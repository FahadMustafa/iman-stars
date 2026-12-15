// Cloudflare Pages Function: the online version of server.js's /api/<name> endpoints, for many families.
// Each family picks its own family code; their data lives in Workers KV (bound as STORE) under
// keys derived from a hash of that code, so families never see each other's games.

const STORES = {
  history: () => [],
  profiles: () => ({ players: null, settings: null }),
  review: () => ({ verified: {}, flags: {} }),
};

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
const MIN_CODE = 8;

async function familyKey(code) {
  const norm = normalize(code);
  if (norm.length < MIN_CODE || norm.length > 60) return null;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`imanstars:${norm}`));
  const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return `fam:${hex.slice(0, 32)}`;
}

// Chosen codes can be guessed, so each device gets a limited number of wrong codes per hour.
const MAX_MISSES = 20;
const missKey = (request) => `miss:${request.headers.get('CF-Connecting-IP') || 'unknown'}`;
async function tooManyMisses(env, request) {
  return Number(await env.STORE.get(missKey(request))) >= MAX_MISSES;
}
async function countMiss(env, request) {
  const n = Number(await env.STORE.get(missKey(request))) || 0;
  await env.STORE.put(missKey(request), String(n + 1), { expirationTtl: 3600 });
}

async function readBody(request) {
  const text = await request.text();
  if (text.length > 5_000_000) throw new Error('Too large');
  return text ? JSON.parse(text) : null;
}

export async function onRequest({ request, env, params }) {
  const name = params.name;
  if (!env.STORE) return json(500, { error: 'KV namespace STORE is not bound' });

  // What the app needs to know before a family is chosen.
  if (name === 'config') return json(200, { multiFamily: true, minCode: MIN_CODE });
  if (await tooManyMisses(env, request)) return json(429, { error: 'slow' });

  let body = null;
  if (!['GET', 'HEAD'].includes(request.method)) {
    try {
      body = await readBody(request);
    } catch {
      return json(400, { error: 'Bad JSON' });
    }
  }

  if (name === 'family' && request.method === 'POST') {
    // Start a new family with the code they chose. Only a hash of it is stored.
    const key = await familyKey(body?.code);
    if (!key) return json(400, { error: 'short' });
    if (await env.STORE.get(`${key}:meta`)) {
      await countMiss(env, request);
      return json(409, { error: 'taken' });
    }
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
  const meta = key && (await env.STORE.get(`${key}:meta`, 'json'));
  if (!meta) {
    await countMiss(env, request);
    return json(401, { error: 'family' });
  }

  if (name === 'family' && request.method === 'DELETE') {
    if (await familyKey(body?.code) !== key) return json(403, { error: 'confirmation' });
    // Keep the hashed key reserved permanently. A previous device can never join a new
    // family by replaying old credentials. Retry also works after a partial purge.
    try {
      if (!meta.deleted) await env.STORE.put(`${key}:meta`, JSON.stringify({ deleted: true }));
      await Promise.all(Object.keys(STORES).map(store => env.STORE.delete(`${key}:${store}`)));
      return json(200, { deleted: true });
    } catch {
      return json(503, { error: 'retry' });
    }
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
    // Games sent from a device that was offline arrive later with their own id and date.
    const history = await read();
    const game = { id: Date.now().toString(36), date: new Date().toISOString(), ...body };
    if (!history.some((g) => g.id === game.id)) history.push(game);
    await write(history);
    return json(200, history);
  }
  if (request.method === 'DELETE' && name === 'history') {
    await write([]);
    return json(200, []);
  }
  if (request.method === 'PUT') {
    if (name === 'history' ? !Array.isArray(body) : !body || typeof body !== 'object') return json(400, { error: 'Bad data' });
    await write(body);
    return json(200, body);
  }
  return json(405, { error: 'Method not allowed' });
}
