// Cast to Screen: upgrades /api/cast?role=<tv|host>&code=<XXXXXX>&token=<token> to a WebSocket in the
// room's Durable Object (cast-worker/, bound as CAST_ROOM). Nothing about the family passes through here.

const CODE_RE = /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/; // CAST_CHARS in tools/cast-relay.js
const TOKEN_RE = /^[a-zA-Z0-9_-]{12,64}$/;
const MAX_PER_HOUR = 120;

const json = (status, value) => new Response(JSON.stringify(value), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
});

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

export async function onRequestGet({ request, env }) {
  if (request.headers.get('Upgrade') !== 'websocket') return json(426, { error: 'websocket_required' });
  // Browsers always send Origin on a WebSocket upgrade, so another site's page can't open rooms from a visitor's IP.
  if (!sameSite(request)) return json(403, { error: 'origin' });
  const url = new URL(request.url);
  const role = url.searchParams.get('role');
  const code = (url.searchParams.get('code') || '').toUpperCase();
  const token = url.searchParams.get('token') || '';
  if ((role !== 'tv' && role !== 'host') || !CODE_RE.test(code) || !TOKEN_RE.test(token)) {
    return json(400, { error: 'bad_params' });
  }
  if (!env.CAST_ROOM) return json(503, { error: 'cast_unavailable' });
  if (!(await limit(env, 'cast', request, MAX_PER_HOUR))) return json(429, { error: 'slow' });

  url.searchParams.set('code', code);
  return env.CAST_ROOM.get(env.CAST_ROOM.idFromName(code)).fetch(new Request(url, request));
}
