// Anonymous question reports, so the team can fix a question for every family.
// Only the question id, its revision, language, reasons and an opted-in note are kept: no family code, name or IP.
// Read them with: node tools/reports.js

const REASONS = ['easy', 'hard', 'wrong', 'unclear', 'translation', 'source', 'other']; // keep in step with FLAG_REASONS in js/game.js
const MAX_PER_HOUR = 30;
const MAX_BYTES = 4000;
const REPORT_TTL = 180 * 24 * 3600; // half a year: long enough to fix a question, short enough not to pile up

const json = (status, value) => new Response(JSON.stringify(value), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
});

// Returns the report to store, or null when the body isn't a well-formed report. Shared with server.js.
export function parseReport(body) {
  if (!body || typeof body !== 'object') return null;
  const { id, revision, language, reasons, note } = body;
  if (typeof id !== 'string' || !/^[1-3]-\d{1,4}$/.test(id)) return null;
  if (typeof revision !== 'string' || !/^-?[0-9a-z]{1,8}$/.test(revision)) return null;
  if (language !== 'ar' && language !== 'en') return null;
  if (!Array.isArray(reasons) || !reasons.length || reasons.some((r) => !REASONS.includes(r))) return null;
  if (note !== undefined && typeof note !== 'string') return null;
  const report = { id, revision, language, reasons: REASONS.filter((r) => reasons.includes(r)) };
  if (note?.trim()) report.note = note.trim().slice(0, 300);
  // KV metadata holds at most 1024 bytes; emoji-heavy notes get trimmed to fit.
  while (new TextEncoder().encode(JSON.stringify(report)).length > 1000) report.note = report.note.slice(0, -20);
  return report;
}

// ---- shared guard: keep identical in functions/api/[name].js, report.js and cast.js (tools/test-family.js checks) ----
const SITE = /^(https:\/\/((www\.)?iman-stars\.com|([a-z0-9-]+\.)?iman-stars\.pages\.dev)|http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?)$/;
const sameSite = (request) => SITE.test(request.headers.get('Origin') || '');
const isJson = (request) => /^application\/json\s*(;|$)/i.test(request.headers.get('Content-Type') || '');
// IPv6 users usually hold a whole /64, so count it as one address.
function ipBucket(request) {
  const ip = (request.headers.get('CF-Connecting-IP') || 'unknown').toLowerCase();
  if (!ip.includes(':') || ip.includes('.')) return ip.slice(ip.lastIndexOf(':') + 1);
  const [head, tail] = ip.split('::');
  const left = head ? head.split(':') : [];
  const right = tail ? tail.split(':') : [];
  const groups = tail === undefined ? left : [...left, ...Array(Math.max(0, 8 - left.length - right.length)).fill('0'), ...right];
  return `${groups.slice(0, 4).map((g) => g.padStart(4, '0')).join(':')}::/64`;
}
// Atomic per-IP hourly counter in the RateLimiter Durable Object (cast-worker/). Any failure counts as over the limit.
async function limit(env, name, request, max, op = 'take') {
  try {
    const stub = env.RATE_LIMIT.get(env.RATE_LIMIT.idFromName(`${name}:${ipBucket(request)}`));
    const res = await stub.fetch(`https://limit/${op}?max=${max}&sec=3600`, { method: 'POST' });
    return res.ok && (await res.json()).ok === true;
  } catch {
    return false;
  }
}
// Reads at most max bytes, refusing early on a declared Content-Length.
async function readBody(request, max) {
  if (Number(request.headers.get('Content-Length')) > max) throw Object.assign(new Error('Too large'), { status: 413 });
  if (!request.body) return null;
  const reader = request.body.getReader();
  const parts = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) {
      reader.cancel().catch(() => {});
      throw Object.assign(new Error('Too large'), { status: 413 });
    }
    parts.push(value);
  }
  const text = await new Blob(parts).text();
  return text ? JSON.parse(text) : null;
}
// ---- end shared guard ----

export async function onRequestPost({ request, env }) {
  if (!env.STORE) return json(500, { error: 'KV namespace STORE is not bound' });
  if (!sameSite(request)) return json(403, { error: 'origin' });
  if (!isJson(request)) return json(415, { error: 'json' });

  let report = null;
  try {
    report = parseReport(await readBody(request, MAX_BYTES));
  } catch (e) {
    if (e.status === 413) return json(413, { error: 'Too large' });
  }
  if (!report) return json(400, { error: 'Bad report' });
  if (!(await limit(env, 'report', request, MAX_PER_HOUR))) return json(429, { error: 'slow' });

  try {
    // The report lives in the key's metadata so one list call returns every report.
    await env.STORE.put(`report:${new Date().toISOString()}:${crypto.randomUUID().slice(0, 8)}`, '', { metadata: report, expirationTtl: REPORT_TTL });
  } catch {
    return json(503, { error: 'retry' });
  }
  return json(200, { ok: true });
}
