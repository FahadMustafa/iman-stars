// Question reports: the Pages endpoint against an in-memory KV, the report summary, and revision-aware flags.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { summarize, printable } = require('./reports');
const { revisionOf } = require('../js/publisher.js');

(async () => {
  const source = fs.readFileSync('functions/api/report.js', 'utf8');
  const { onRequestPost, parseReport } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));

  const ok = { id: '2-26', revision: '-1x9k2', language: 'ar', reasons: ['translation', 'wrong'] };
  assert.deepEqual(parseReport(ok), { ...ok, reasons: ['wrong', 'translation'] }, 'reasons come back in canonical order');
  assert.equal(parseReport({ ...ok, note: '  ' }).note, undefined, 'blank notes are dropped');
  assert.equal(parseReport({ ...ok, note: 'x'.repeat(500) }).note.length, 300);
  const emoji = parseReport({ ...ok, note: '🌙'.repeat(300) });
  assert.ok(new TextEncoder().encode(JSON.stringify(emoji)).length <= 1000, 'fits KV metadata');
  for (const bad of [null, { ...ok, id: '../x' }, { ...ok, revision: 'NOT VALID' }, { ...ok, language: 'fr' },
    { ...ok, reasons: [] }, { ...ok, reasons: ['spam'] }, { ...ok, note: 5 }, { ...ok, family: 'x', id: 7 }]) {
    assert.equal(parseReport(bad), null, JSON.stringify(bad));
  }
  assert.equal(parseReport({ ...ok, family: 'secret' }).family, undefined, 'unknown fields are never stored');

  const kv = new Map();
  let kvDown = false;
  const used = new Map();
  // Counts like the RateLimiter Durable Object (tested in tools/test-family.js).
  const RATE_LIMIT = { idFromName: (n) => n, get: (id) => ({ fetch: async (url) => {
    const n = (used.get(id) || 0) + 1;
    const ok = n <= Number(new URL(url).searchParams.get('max'));
    if (ok) used.set(id, n);
    return Response.json({ ok });
  } }) };
  const env = { RATE_LIMIT, STORE: { get: async (k) => kv.get(k)?.value ?? null,
    put: async (k, value, opts) => { if (kvDown) throw Error('KV down'); kv.set(k, { value, ...opts }); } } };
  const post = (body, { origin = 'https://iman-stars.com', type = 'application/json', e = env } = {}) => onRequestPost({ env: e, request: new Request('https://x.test/api/report', {
    method: 'POST', headers: { 'CF-Connecting-IP': '1.2.3.4', ...(origin ? { Origin: origin } : {}), ...(type ? { 'Content-Type': type } : {}) },
    body: typeof body === 'string' ? body : JSON.stringify(body) }) });
  assert.equal((await post(ok, { origin: null })).status, 403, 'same-site Origin required');
  assert.equal((await post(ok, { origin: 'https://evil.example' })).status, 403);
  assert.equal((await post(ok, { type: 'text/plain' })).status, 415, 'JSON required');
  assert.equal((await post('x'.repeat(5000))).status, 413);
  assert.equal((await post(ok)).status, 200);
  const stored = [...kv].find(([k]) => k.startsWith('report:'));
  assert.deepEqual(stored[1].metadata, parseReport(ok));
  assert.equal(stored[1].expirationTtl, 180 * 24 * 3600, 'reports expire after 180 days');
  assert.equal((await post('{nope')).status, 400);
  assert.equal((await post({ ...ok, id: 'x' })).status, 400);
  for (let i = 1; i < 30; i++) assert.equal((await post(ok)).status, 200);
  assert.equal((await post(ok)).status, 429, 'per-device hourly limit');
  assert.equal([...kv.keys()].filter((k) => k.startsWith('report:')).length, 30);
  // Fail closed: no limiter or a failed write is an error, never a silent pass.
  assert.equal((await post(ok, { e: { STORE: env.STORE } })).status, 429);
  used.clear();
  kvDown = true;
  assert.equal((await post(ok)).status, 503);
  kvDown = false;

  const q = { id: '1-01', level: 1, type: 'tf', cat: 'quran', q: { ar: 'أ', en: 'A' }, answer: true };
  const rev = revisionOf(q);
  const groups = summarize([
    { id: q.id, revision: rev, language: 'ar', reasons: ['wrong'], note: 'خطأ', at: '2026-12-16T01' },
    { id: q.id, revision: rev, language: 'en', reasons: ['wrong', 'unclear'], at: '2026-12-16T02' },
    { id: q.id, revision: 'old', language: 'en', reasons: ['hard'], at: '2026-12-15' },
    { id: '9-99', revision: 'x', language: 'ar', reasons: ['other'], at: '2026-12-16' },
  ], { [q.id]: q });
  assert.deepEqual(groups[0], { id: q.id, count: 2, reasons: { wrong: 2, unclear: 1 }, notes: ['[ar] خطأ'], stale: 1, latest: '2026-12-16T02' });
  assert.equal(groups[1].unknown, true);

  // Report notes reach the maintainer's terminal: no escape sequences or control characters survive.
  assert.equal(printable('ok\x1b[2J\x1b[31mred\x1b[0m\x1b]0;title\x07 done\r\n\x07\u202e'), 'okred done');
  assert.equal(printable('ملاحظة عربية 🌙'), 'ملاحظة عربية 🌙');
  const [noisy] = summarize([{ id: q.id, revision: rev, language: 'en', reasons: ['other'], note: 'hi\x1b]52;c;ZXZpbA==\x07!', at: '1' }], { [q.id]: q });
  assert.deepEqual(noisy.notes, ['[en] hi!']);

  // A family flag hides only the revision it was raised on; older flags without a revision keep hiding.
  const game = fs.readFileSync('js/game.js', 'utf8');
  const ctx = vm.createContext({ revisionOf, PUBLISHER: { release: false }, publisherIds: new Set() });
  vm.runInContext(`${game.match(/function isUsable[\s\S]*?\n}\n/)[0]}; this.isUsable = isUsable;`, ctx);
  const usable = (flag) => {
    ctx.S = { review: { flags: flag ? { [q.id]: flag } : {}, retired: {} }, settings: { verifiedOnly: false } };
    return ctx.isUsable(q);
  };
  assert.equal(usable(null), true);
  assert.equal(usable({ rev }), false);
  assert.equal(usable({}), false);
  assert.equal(usable({ rev: 'old' }), true, 'a fixed question comes back');

  console.log('Question report checks passed');
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
