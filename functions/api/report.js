// Anonymous question reports, so the team can fix a question for every family.
// Only the question id, its revision, language, reasons and an opted-in note are kept: no family code, name or IP.
// Read them with: node tools/reports.js

const REASONS = ['easy', 'hard', 'wrong', 'unclear', 'translation', 'source', 'other']; // keep in step with FLAG_REASONS in js/game.js
const MAX_PER_HOUR = 30;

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

export async function onRequestPost({ request, env }) {
  if (!env.STORE) return json(500, { error: 'KV namespace STORE is not bound' });
  const limitKey = `rl:report:${request.headers.get('CF-Connecting-IP') || 'unknown'}`;
  const sent = Number(await env.STORE.get(limitKey)) || 0;
  if (sent >= MAX_PER_HOUR) return json(429, { error: 'slow' });

  let report = null;
  try {
    const text = await request.text();
    if (text.length <= 4000) report = parseReport(JSON.parse(text));
  } catch {
    /* falls through to 400 */
  }
  if (!report) return json(400, { error: 'Bad report' });

  await env.STORE.put(limitKey, String(sent + 1), { expirationTtl: 3600 });
  // The report lives in the key's metadata so one list call returns every report.
  await env.STORE.put(`report:${new Date().toISOString()}:${crypto.randomUUID().slice(0, 8)}`, '', { metadata: report });
  return json(200, { ok: true });
}
