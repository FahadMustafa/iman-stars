// The real Pages handler against an isolated in-memory KV and the real RateLimiter Durable Object (cast-worker/).
// No Cloudflare credentials needed.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { createHash } = require('node:crypto');

const load = (src) => import('data:text/javascript;base64,' + Buffer.from(src).toString('base64'));

// cast-worker/index.js imports cloudflare:workers; give it a stand-in base class and an in-memory storage.
async function rateLimiter() {
  const src = readFileSync('cast-worker/index.js', 'utf8')
    .replace("import { DurableObject } from 'cloudflare:workers';", 'class DurableObject { constructor(ctx) { this.ctx = ctx; } }');
  const { RateLimiter } = await load(src);
  const objects = new Map();
  const storage = () => {
    const m = new Map();
    return { m, get: async (k) => structuredClone(m.get(k)), put: async (k, v) => { m.set(k, structuredClone(v)); },
      deleteAll: async () => m.clear(), setAlarm: async (t) => { m.alarm = t; } };
  };
  // Like the runtime, hold requests until the constructor's blockConcurrencyWhile has finished.
  const ctx = (store) => { const c = { storage: store, blockConcurrencyWhile: (fn) => { c.ready = fn(); } }; return c; };
  const object = (id) => objects.get(id) || objects.set(id, new RateLimiter(ctx(storage()))).get(id);
  const call = async (o, url, init) => { await o.ctx.ready; return o.fetch(new Request(url, init)); };
  return { RateLimiter, objects, object, ctx, call, ns: { idFromName: (n) => n, get: (id) => ({ fetch: (url, init) => call(object(id), url, init) }) } };
}

(async () => {
  const source = readFileSync('functions/api/[name].js', 'utf8');
  const { onRequest } = await load(source);
  const limiter = await rateLimiter();
  const kv = new Map();
  let fail;
  const STORE = {
    get: async (key, type) => {
      if (fail === 'get') throw Error('KV down');
      return type === 'json' ? JSON.parse(kv.get(key) ?? 'null') : kv.get(key);
    },
    put: async (key, value) => {
      if (fail === 'put') throw Error('KV down');
      kv.set(key, value);
    },
    delete: async key => {
      if (fail === 'delete' && key.endsWith(':review')) throw Error('interrupted');
      kv.delete(key);
    },
  };
  const env = { STORE, RATE_LIMIT: limiter.ns };
  const SITE = 'https://iman-stars.com';
  const api = async (code, method, name, body, { ip = '1.1.1.1', origin = SITE, type = 'application/json', env: e = env } = {}) => {
    const headers = { 'CF-Connecting-IP': ip };
    if (code !== null) headers['X-Family-Code'] = encodeURIComponent(code);
    if (origin) headers.Origin = origin;
    if (body !== undefined && type) headers['Content-Type'] = type;
    const request = new Request('https://iman-stars.com/api/' + name, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
    return onRequest({ request, env: e, params: { name } });
  };

  // Deletion, interruption, retry, isolation and code reuse.
  const a = 'family-test-alpha', b = 'family-test-beta';
  for (const code of [a, b]) {
    assert.equal((await api(code, 'POST', 'family', { code, name: code })).status, 200);
    for (const key of ['profiles', 'review', 'history']) {
      const value = key === 'history' ? [{ id: code }] : { name: code };
      assert.equal((await api(code, 'PUT', key, value)).status, 200);
    }
  }
  const other = [...kv].filter(([, v]) => v.includes(b));
  assert.equal((await api(a, 'DELETE', 'family', { code: b })).status, 403);
  assert.equal((await api(a, 'GET', 'history')).status, 200);
  fail = 'delete';
  assert.equal((await api(a, 'DELETE', 'family', { code: a })).status, 503);
  assert.equal((await api(a, 'POST', 'history', { id: 'stale' })).status, 410);
  fail = null;
  assert.equal((await api(a, 'DELETE', 'family', { code: a })).status, 200);
  assert.equal((await api(a, 'DELETE', 'family', { code: a })).status, 200);
  assert.equal((await api(a, 'POST', 'family', { code: a })).status, 409, 'a deleted code stays reserved');
  assert.equal((await api(a, 'GET', 'family')).status, 410);
  assert.equal((await api(a, 'PUT', 'profiles', { name: 'old' })).status, 410);
  assert.ok(![...kv.values()].some(v => v.includes(a)));
  assert.equal(other.length, 4);
  for (const [k, v] of other) assert.equal(kv.get(k), v);

  // New codes: at least 12 normalized characters, not all digits, not one repeated character.
  for (const [code, error] of [['short-code', 'short'], ['123456789012', 'weak'], ['٠١٢٣٤٥٦٧٨٩٠١', 'weak'], ['zzzz-zzzz-zzzz', 'weak']]) {
    const res = await api(code, 'POST', 'family', { code }, { ip: '2.2.2.2' });
    assert.equal(res.status, 400, code);
    assert.deepEqual(await res.json(), { error }, code);
  }
  // A family made under the old 8-character rule keeps working with its code.
  const oldKey = `fam:${createHash('sha256').update('imanstars:oldfam88').digest('hex').slice(0, 32)}`;
  kv.set(`${oldKey}:meta`, JSON.stringify({ name: 'Old' }));
  assert.equal((await api('Old-Fam-88', 'GET', 'family')).status, 200);
  assert.equal((await api('Old-Fam-88', 'PUT', 'profiles', { players: [] })).status, 200);

  // Same-site Origin and JSON are required for state changes; reads need neither.
  assert.equal((await api(b, 'PUT', 'profiles', { x: 1 }, { origin: null })).status, 403);
  assert.equal((await api(b, 'PUT', 'profiles', { x: 1 }, { origin: 'https://evil.example' })).status, 403);
  assert.equal((await api(b, 'PUT', 'profiles', { x: 1 }, { origin: 'https://iman-stars.com.evil.example' })).status, 403);
  assert.equal((await api(b, 'PUT', 'profiles', { x: 1 }, { type: 'text/plain' })).status, 415);
  for (const origin of ['https://www.iman-stars.com', 'https://iman-stars.pages.dev', 'https://3f2a1b.iman-stars.pages.dev', 'http://localhost:8788']) {
    assert.equal((await api(b, 'PUT', 'profiles', { x: 1 }, { origin })).status, 200, origin);
  }
  assert.equal((await api(b, 'GET', 'profiles', undefined, { origin: null })).status, 200);

  // Body size: a declared Content-Length over 5 MB is refused before auth, and an undeclared stream is cut off while reading.
  const raw = (headers, body) => onRequest({ env, params: { name: 'history' }, request: { method: 'PUT', headers: new Headers(headers), body } });
  const big = await raw({ Origin: SITE, 'Content-Type': 'application/json', 'Content-Length': '6000000', 'CF-Connecting-IP': '3.3.3.3' }, null);
  assert.equal(big.status, 413);
  let pulls = 0;
  const stream = new ReadableStream({ pull(c) { pulls++; c.enqueue(new Uint8Array(1_000_000).fill(32)); if (pulls > 20) c.close(); } });
  assert.equal((await raw({ Origin: SITE, 'Content-Type': 'application/json', 'X-Family-Code': b, 'CF-Connecting-IP': '3.3.3.3' }, stream)).status, 413);
  assert.ok(pulls <= 7, `stopped reading after ${pulls} MB`);

  // History is trimmed by bytes, not characters: Arabic is two bytes a letter, and the kept list must PUT back.
  const bKey = `fam:${createHash('sha256').update('imanstars:familytestbeta').digest('hex').slice(0, 32)}`;
  kv.set(`${bKey}:history`, JSON.stringify(Array.from({ length: 300 }, (_, i) => ({ id: `ar${i}`, note: 'ن'.repeat(10_000) }))));
  const keptAr = await (await api(b, 'POST', 'history', { id: 'ar300' })).json();
  const bytes = new TextEncoder().encode(JSON.stringify(keptAr)).length;
  assert.ok(bytes <= 5_000_000 && bytes > 4_900_000, `${bytes} bytes kept`);
  assert.equal(keptAr.at(-1).id, 'ar300');
  assert.equal((await api(b, 'PUT', 'history', keptAr)).status, 200, 'the kept list fits a PUT');

  // History keeps the newest 500 games.
  const games = Array.from({ length: 600 }, (_, i) => ({ id: `g${i}`, date: '2026-12-01' }));
  assert.equal((await (await api(b, 'PUT', 'history', games)).json()).length, 500);
  const posted = await (await api(b, 'POST', 'history', { id: 'newest' })).json();
  assert.equal(posted.length, 500);
  assert.deepEqual([posted[0].id, posted.at(-1).id], ['g101', 'newest']);
  assert.equal((await api(b, 'POST', 'history', [1, 2])).status, 400);

  // Wrong codes: 20 an hour per address, counted atomically even when sent all at once.
  const burst = await Promise.all(Array.from({ length: 60 }, (_, i) => api(`wrong-code-${i}-xyz`, 'GET', 'history', undefined, { ip: '4.4.4.4' })));
  const statuses = burst.map((r) => r.status);
  assert.equal(statuses.filter((s) => s === 401).length, 20);
  assert.equal(statuses.filter((s) => s === 429).length, 40);
  assert.equal((await api(b, 'GET', 'history', undefined, { ip: '4.4.4.4' })).status, 429, 'locked out for the hour');
  assert.equal((await api(b, 'GET', 'history', undefined, { ip: '5.5.5.5' })).status, 200, 'other addresses unaffected');
  // A right code hands its slot back, so a family can use the app all day.
  for (let i = 0; i < 60; i++) assert.equal((await api(b, 'GET', 'profiles', undefined, { ip: '6.6.6.6' })).status, 200);
  // Requests with no code (another site's page, say) cost nothing and can't lock the device out.
  for (let i = 0; i < 30; i++) assert.equal((await api(null, 'GET', 'history', undefined, { ip: '7.7.7.7' })).status, 401);
  assert.equal((await api(b, 'GET', 'history', undefined, { ip: '7.7.7.7' })).status, 200);
  // IPv6: one budget per /64.
  for (let i = 0; i < 20; i++) assert.equal((await api(`wrong-v6-${i}-abc`, 'GET', 'history', undefined, { ip: `2001:db8:1:2::${i + 1}` })).status, 401);
  assert.equal((await api(b, 'GET', 'history', undefined, { ip: '2001:db8:1:2:ffff:ffff:ffff:ffff' })).status, 429);
  assert.equal((await api(b, 'GET', 'history', undefined, { ip: '2001:db8:1:3::1' })).status, 200);

  // New families: 10 an hour per address, taken codes included.
  for (let i = 0; i < 10; i++) assert.equal((await api(null, 'POST', 'family', { code: `brand-new-family-${i}` }, { ip: '8.8.8.8' })).status, 200);
  assert.equal((await api(null, 'POST', 'family', { code: 'brand-new-family-x' }, { ip: '8.8.8.8' })).status, 429);
  assert.equal(kv.has(`fam:${createHash('sha256').update('imanstars:brandnewfamilyx').digest('hex').slice(0, 32)}:meta`), false);

  // Fail closed: no limiter, a broken limiter or a KV failure never falls through to normal handling.
  const { RATE_LIMIT, ...noLimiter } = env;
  assert.equal((await api(b, 'GET', 'history', undefined, { ip: '9.9.9.9', env: noLimiter })).status, 429);
  const broken = { ...env, RATE_LIMIT: { idFromName: (n) => n, get: () => ({ fetch: async () => { throw Error('DO down'); } }) } };
  assert.equal((await api(b, 'GET', 'history', undefined, { ip: '9.9.9.9', env: broken })).status, 429);
  assert.equal((await api(null, 'POST', 'family', { code: 'brand-new-family-y' }, { ip: '9.9.9.9', env: broken })).status, 429);
  fail = 'put';
  assert.equal((await api(b, 'PUT', 'profiles', { x: 2 }, { ip: '9.9.9.9' })).status, 503);
  fail = 'get';
  assert.equal((await api(b, 'GET', 'history', undefined, { ip: '9.9.9.9' })).status, 503);
  fail = null;

  // RateLimiter: take, refund and window reset.
  const rl = limiter.object('unit');
  const take = async (op = 'take') => (await (await limiter.call(rl, `https://limit/${op}?max=2&sec=60`, { method: 'POST' })).json()).ok;
  assert.deepEqual([await take(), await take(), await take()], [true, true, false]);
  assert.equal(await take('refund'), true);
  assert.deepEqual([await take(), await take()], [true, false]);
  rl.w.until = Date.now() - 1;
  assert.equal(await take(), true, 'a new window starts after the old one ends');
  assert.equal((await rl.fetch(new Request('https://limit/take?max=0&sec=60', { method: 'POST' }))).status, 400);
  await rl.alarm();
  assert.equal(rl.ctx.storage.m.size, 0);
  // A refund is stored too: after eviction the full budget is back.
  const spaced = limiter.object('refund-evict');
  for (let i = 0; i < 3; i++) {
    await limiter.call(spaced, 'https://limit/take?max=3&sec=60', { method: 'POST' });
    await limiter.call(spaced, 'https://limit/refund?max=3&sec=60', { method: 'POST' });
  }
  const woken = new limiter.RateLimiter(limiter.ctx(spaced.ctx.storage));
  for (let i = 0; i < 3; i++) assert.equal((await (await limiter.call(woken, 'https://limit/take?max=3&sec=60', { method: 'POST' })).json()).ok, true, 'refunds survive eviction');
  // Evicted and reloaded: the stored count comes back.
  const kept = limiter.object('evict');
  for (let i = 0; i < 3; i++) await limiter.call(kept, 'https://limit/take?max=3&sec=60', { method: 'POST' });
  const { RateLimiter } = limiter;
  const reborn = new RateLimiter(limiter.ctx(kept.ctx.storage));
  assert.equal((await (await limiter.call(reborn, 'https://limit/take?max=3&sec=60', { method: 'POST' })).json()).ok, false);

  // The guard block is shared by all three Pages Functions.
  const guard = (file) => readFileSync(file, 'utf8').match(/\/\/ ---- shared guard[\s\S]*?\/\/ ---- end shared guard ----/)[0];
  assert.equal(guard('functions/api/report.js'), guard('functions/api/[name].js'));
  assert.equal(guard('functions/api/cast.js'), guard('functions/api/[name].js'));
  // Pages must bind the limiter, and the Worker must migrate its class.
  assert.match(readFileSync('tools/deploy.js', 'utf8'), /'name = "RATE_LIMIT"',\s*'class_name = "RateLimiter"',\s*'script_name = "iman-stars-cast"'/);
  assert.match(readFileSync('cast-worker/wrangler.toml', 'utf8'), /tag = "v2"\nnew_sqlite_classes = \["RateLimiter"\]/);

  console.log('Family deletion, code rules, origin, size caps, rate limits and fail-closed checks passed');
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
