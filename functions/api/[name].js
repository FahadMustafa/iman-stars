// Cloudflare Pages Function: the online version of server.js's /api/<name> endpoints, for many families.
// Each family picks its own family code; their data lives in Workers KV (bound as STORE) under
// keys derived from a hash of that code, so families never see each other's games.

const STORES = {
  history: () => [],
  profiles: () => ({ players: null, settings: null }),
  review: () => ({ verified: {}, flags: {} }),
};
// Newest games kept: over a year of daily play, and about what fits the 5 MB body cap at ~8 KB per family night.
// Keep MAX_GAMES and MAX_BODY in step with js/storage.js.
const MAX_GAMES = 500;
const MAX_BODY = 5_000_000;

const json = (status, value) => new Response(JSON.stringify(value), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
});

// Families choose their own code. Typing it should be forgiving: case, spaces, dashes, Arabic diacritics
// and letter variants (أ/ا, ة/ه, ى/ي) and Arabic digits don't matter. Keep in step with normCode in js/game.js.
function normalize(code) {
  return String(code || '').normalize('NFKC').toLowerCase()
    .replace(/[ً-ْٰـ]/g, '') // harakat, dagger alif, tatweel (U+064B–0652, 0670, 0640)
    .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x6f0))
    .replace(/[^\p{L}\p{N}]/gu, '');
}
const MIN_CODE = 8; // existing families keep working with 8+ characters
const NEW_CODE = 12;
// Why a new family code is refused, or '' when it is fine. Keep in step with codeProblem in js/game.js.
function codeProblem(code) {
  const norm = normalize(code);
  if (norm.length < NEW_CODE || norm.length > 60) return 'short';
  return /^\d+$/.test(norm) || /^(.)\1*$/u.test(norm) ? 'weak' : '';
}

async function familyKey(code) {
  const norm = normalize(code);
  if (norm.length < MIN_CODE || norm.length > 60) return null;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`imanstars:${norm}`));
  const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return `fam:${hex.slice(0, 32)}`;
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

// Chosen codes can be guessed, so each address gets MAX_MISSES unproven codes an hour. Every family request
// takes one from the budget up front and hands it back once the code checks out, so parallel guesses can't race it.
const MAX_MISSES = 20;
const MAX_NEW = 10; // new families per address an hour; a taken code also answers "this code exists"

export async function onRequest(context) {
  try {
    return await handle(context);
  } catch {
    return json(503, { error: 'retry' }); // a failed KV read or write never falls through
  }
}

async function handle({ request, env, params }) {
  const name = params.name;
  if (!env.STORE) return json(500, { error: 'KV namespace STORE is not bound' });

  // What the app needs to know before a family is chosen.
  if (name === 'config') return json(200, { multiFamily: true, minCode: MIN_CODE, newCode: NEW_CODE });

  let body = null;
  if (!['GET', 'HEAD'].includes(request.method)) {
    if (!sameSite(request)) return json(403, { error: 'origin' });
    if (request.body && !isJson(request)) return json(415, { error: 'json' });
    try {
      body = await readBody(request, MAX_BODY);
    } catch (e) {
      return e.status === 413 ? json(413, { error: 'Too large' }) : json(400, { error: 'Bad JSON' });
    }
  }

  if (name === 'family' && request.method === 'POST') {
    // Start a new family with the code they chose. Only a hash of it is stored.
    const problem = codeProblem(body?.code);
    if (problem) return json(400, { error: problem });
    if (!(await limit(env, 'new', request, MAX_NEW))) return json(429, { error: 'slow' });
    const key = await familyKey(body.code);
    if (await env.STORE.get(`${key}:meta`)) return json(409, { error: 'taken' });
    const meta = { name: String(body?.name || '').trim().slice(0, 40), created: new Date().toISOString() };
    await env.STORE.put(`${key}:meta`, JSON.stringify(meta));
    return json(200, meta);
  }

  // Everything else belongs to one family, named by the X-Family-Code header (URI-encoded, so Arabic codes work).
  let headerCode = request.headers.get('X-Family-Code') || '';
  try {
    headerCode = decodeURIComponent(headerCode);
  } catch {
    /* not encoded — use as is */
  }
  const key = await familyKey(headerCode);
  // No code (or one that can't exist) guesses nothing, so it costs nothing: other sites can't lock a device out.
  if (!key) return json(401, { error: 'family' });
  if (!(await limit(env, 'miss', request, MAX_MISSES))) return json(429, { error: 'slow' });
  const meta = await env.STORE.get(`${key}:meta`, 'json');
  if (!meta) return json(401, { error: 'family' });
  await limit(env, 'miss', request, MAX_MISSES, 'refund');

  if (name === 'family' && request.method === 'DELETE') {
    if (await familyKey(body?.code) !== key) return json(403, { error: 'confirmation' });
    // Keep the hashed key reserved permanently. A previous device can never join a new
    // family by replaying old credentials. Retry also works after a partial purge.
    if (!meta.deleted) await env.STORE.put(`${key}:meta`, JSON.stringify({ deleted: true }));
    await Promise.all(Object.keys(STORES).map(store => env.STORE.delete(`${key}:${store}`)));
    return json(200, { deleted: true });
  }
  if (meta.deleted) return json(410, { error: 'deleted' });
  if (name === 'family') {
    if (request.method === 'GET') return json(200, meta);
    if (request.method === 'PUT') {
      const next = { ...meta, name: String(body?.name || meta.name).trim().slice(0, 40) };
      await env.STORE.put(`${key}:meta`, JSON.stringify(next));
      return json(200, next);
    }
    return json(405, { error: 'Method not allowed' });
  }

  if (!Object.hasOwn(STORES, name)) return json(404, { error: 'Unknown store' });
  const read = async () => (await env.STORE.get(`${key}:${name}`, 'json')) ?? STORES[name]();
  const write = (value) => env.STORE.put(`${key}:${name}`, JSON.stringify(value));

  if (request.method === 'GET') return json(200, await read());
  if (request.method === 'POST' && name === 'history') {
    if (!body || typeof body !== 'object' || Array.isArray(body)) return json(400, { error: 'Bad data' });
    // Games sent from a device that was offline arrive later with their own id and date.
    const history = await read();
    const game = { id: Date.now().toString(36), date: new Date().toISOString(), ...body };
    if (!history.some((g) => g.id === game.id)) history.push(game);
    const kept = newest(history);
    await write(kept);
    return json(200, kept);
  }
  if (request.method === 'DELETE' && name === 'history') {
    await write([]);
    return json(200, []);
  }
  if (request.method === 'PUT') {
    if (name === 'history' ? !Array.isArray(body) : !body || typeof body !== 'object') return json(400, { error: 'Bad data' });
    const value = name === 'history' ? newest(body) : body;
    await write(value);
    return json(200, value);
  }
  return json(405, { error: 'Method not allowed' });
}

// The newest MAX_GAMES games whose JSON stays under the body cap in bytes, so a device can always PUT the list back.
// Keep in step with newest() in js/storage.js.
function newest(history) {
  const kept = history.slice(-MAX_GAMES);
  const enc = new TextEncoder();
  const sizes = kept.map((g) => enc.encode(JSON.stringify(g) ?? 'null').length + 1); // +1: the comma or closing bracket
  let total = sizes.reduce((a, b) => a + b, 1);
  let drop = 0;
  while (kept.length - drop > 1 && total > MAX_BODY) total -= sizes[drop++];
  return kept.slice(drop);
}
