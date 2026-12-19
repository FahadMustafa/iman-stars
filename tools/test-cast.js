// Cast to Screen relay: the local RFC 6455 relay (tools/cast-relay.js) end to end with Node's WebSocket
// client and raw sockets, plus checks on the hosted Pages Function and Durable Object sources.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const net = require('node:net');
const crypto = require('node:crypto');
const { attachCastRelay, CAST_CHARS, isValidCode, isValidToken } = require('./cast-relay');

const T = { tv: 'tv-token-aaaaaaaa', tv2: 'tv-token-bbbbbbbb', host: 'host-token-aaaaaa', host2: 'host-token-bbbbbb', host3: 'host-token-cccccc' };

(async () => {
  assert.equal(CAST_CHARS.length, 31);
  assert.ok(isValidCode('AB23CD') && !isValidCode('AB10CD') && !isValidCode('ab23cd') && !isValidCode('AB2C') && !isValidCode('ABCDEFG'));
  assert.ok(isValidToken('abcDEF_123-xy') && !isValidToken('short') && !isValidToken('x'.repeat(65)) && !isValidToken('bad token!!!'));

  const server = http.createServer((req, res) => { res.writeHead(404); res.end(); });
  attachCastRelay(server);
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `ws://127.0.0.1:${server.address().port}/api/cast`;

  // A client that queues messages and records how it closed.
  function connect(role, code, token) {
    const ws = new WebSocket(`${base}?role=${role}&code=${code}&token=${token}`);
    const inbox = [];
    let waiter = null;
    ws.closed = new Promise((resolve) => ws.addEventListener('close', (e) => resolve({ code: e.code, reason: e.reason })));
    ws.addEventListener('message', (e) => {
      inbox.push(JSON.parse(e.data));
      if (waiter) { waiter(); waiter = null; }
    });
    ws.next = async (ms = 2000) => {
      if (!inbox.length) {
        await Promise.race([new Promise((r) => { waiter = r; }), ws.closed, new Promise((r) => setTimeout(r, ms))]);
      }
      if (!inbox.length) throw new Error(`${role}: no message`);
      return inbox.shift();
    };
    ws.inbox = inbox;
    ws.json = (v) => ws.send(JSON.stringify(v));
    return ws;
  }
  const quiet = (ms = 150) => new Promise((r) => setTimeout(r, ms));

  // TV creates a room.
  const tv = connect('tv', 'AB23CD', T.tv);
  assert.deepEqual(await tv.next(), { type: 'welcome', role: 'tv', code: 'AB23CD', paired: false });

  // Bad params, a taken code, and a host for a room with no TV are all turned away with a reason.
  assert.equal((await connect('tv', 'AB10CD', T.tv).closed).code, 4000, 'bad code');
  assert.equal((await connect('boss', 'AB23CD', T.tv).closed).code, 4000, 'bad role');
  assert.equal((await connect('host', 'AB23CD', 'short').closed).code, 4000, 'bad token');
  assert.deepEqual(await connect('tv', 'AB23CD', T.tv2).closed, { code: 4009, reason: 'room_in_use' });
  assert.deepEqual(await connect('host', 'ZZZZZZ', T.host).closed, { code: 4004, reason: 'no_tv' });

  // A host pairs (lowercase code is fine) and messages flow both ways, including Arabic over 126 bytes.
  let host = connect('host', 'ab23cd', T.host);
  assert.deepEqual(await host.next(), { type: 'welcome', role: 'host', code: 'AB23CD', paired: true });
  assert.deepEqual(await tv.next(), { type: 'peer', role: 'host', connected: true });
  const arabic = { type: 'state', q: 'ما هي أول سورة نزلت على النبي صلى الله عليه وسلم في غار حراء؟ '.repeat(3) };
  assert.ok(Buffer.byteLength(JSON.stringify(arabic)) > 126);
  host.json(arabic);
  assert.deepEqual(await tv.next(), arabic, 'host -> tv');
  tv.json({ type: 'answer', pick: 2 });
  assert.deepEqual(await host.next(), { type: 'answer', pick: 2 }, 'tv -> host');
  assert.ok(Buffer.byteLength(JSON.stringify({ type: 'state', pad: 'x'.repeat(30000) })) < 65536);
  host.json({ type: 'state', pad: 'x'.repeat(30000) });
  assert.equal((await tv.next()).pad.length, 30000, 'large message within the limit');

  // Hijack blocked: a second phone with another token can't take the room.
  assert.deepEqual(await connect('host', 'AB23CD', T.host2).closed, { code: 4003, reason: 'room_locked' });

  // Ping is answered and not forwarded.
  host.json({ type: 'ping' });
  assert.deepEqual(await host.next(), { type: 'pong' });
  await quiet();
  assert.equal(tv.inbox.length, 0, 'ping not relayed');

  // The host drops (phone slept) and comes back with the same token: the lock held, relaying resumes.
  host.close();
  assert.deepEqual(await tv.next(), { type: 'peer', role: 'host', connected: false });
  assert.deepEqual(await connect('host', 'AB23CD', T.host2).closed, { code: 4003, reason: 'room_locked' }, 'lock kept while host is away');
  host = connect('host', 'AB23CD', T.host);
  assert.equal((await host.next()).type, 'welcome');
  assert.deepEqual(await tv.next(), { type: 'peer', role: 'host', connected: true });
  host.json({ type: 'again' });
  assert.deepEqual(await tv.next(), { type: 'again' });

  // Same host token on a second socket replaces the first cleanly.
  const host1 = host;
  host = connect('host', 'AB23CD', T.host);
  assert.deepEqual(await host1.closed, { code: 4010, reason: 'replaced' });
  assert.equal((await host.next()).type, 'welcome');
  assert.deepEqual(await tv.next(), { type: 'peer', role: 'host', connected: true });
  await quiet();
  assert.equal(tv.inbox.length, 0, 'replacement does not report a disconnect');

  // Oversized message (64-bit frame length) closes that socket with 4013.
  host.send(JSON.stringify({ type: 'state', pad: 'x'.repeat(70000) }));
  assert.deepEqual(await host.closed, { code: 4013, reason: 'too_large' });
  await quiet();
  assert.equal(tv.inbox.filter((m) => m.type === 'state').length, 0, 'oversized message not relayed');
  tv.inbox.length = 0;

  // Host unpairs: the TV hears it, the host is closed with 1000, and a different phone can now pair.
  host = connect('host', 'AB23CD', T.host);
  assert.equal((await host.next()).type, 'welcome');
  assert.equal((await tv.next()).type, 'peer');
  host.json({ type: 'unpair' });
  assert.deepEqual(await tv.next(), { type: 'unpaired', by: 'host' });
  assert.equal((await host.closed).code, 1000);
  const host3 = connect('host', 'AB23CD', T.host3);
  assert.deepEqual(await host3.next(), { type: 'welcome', role: 'host', code: 'AB23CD', paired: true });
  assert.deepEqual(await tv.next(), { type: 'peer', role: 'host', connected: true });

  // TV reconnects with its own token: old TV socket replaced, pairing kept.
  const tvB = connect('tv', 'AB23CD', T.tv);
  assert.deepEqual(await tv.closed, { code: 4010, reason: 'replaced' });
  assert.deepEqual(await tvB.next(), { type: 'welcome', role: 'tv', code: 'AB23CD', paired: true });
  assert.deepEqual(await host3.next(), { type: 'peer', role: 'tv', connected: true });

  // TV leaves while a phone holds the pairing: another TV can't take the room over, even with the code.
  tvB.close();
  assert.deepEqual(await host3.next(), { type: 'peer', role: 'tv', connected: false });
  assert.deepEqual(await connect('tv', 'AB23CD', T.tv2).closed, { code: 4009, reason: 'room_in_use' });
  await quiet();
  assert.equal(host3.readyState, WebSocket.OPEN, 'the paired phone is untouched');
  // The paired TV comes back; once the phone unpairs, the room is free and a new TV may claim it.
  const tvD = connect('tv', 'AB23CD', T.tv);
  assert.deepEqual(await tvD.next(), { type: 'welcome', role: 'tv', code: 'AB23CD', paired: true });
  assert.deepEqual(await host3.next(), { type: 'peer', role: 'tv', connected: true });
  host3.json({ type: 'unpair' });
  assert.equal((await host3.closed).code, 1000);
  assert.deepEqual(await tvD.next(), { type: 'unpaired', by: 'host' });
  tvD.close();
  await quiet();
  const tvC = connect('tv', 'AB23CD', T.tv2);
  assert.deepEqual(await tvC.next(), { type: 'welcome', role: 'tv', code: 'AB23CD', paired: false });
  tvC.close();

  // Raw socket: byte-by-byte TCP chunks, two frames in one chunk, fragmented messages and control frames.
  const raw = net.connect(server.address().port, '127.0.0.1');
  await new Promise((r) => raw.once('connect', r));
  let rawBuf = Buffer.alloc(0);
  raw.on('data', (d) => { rawBuf = Buffer.concat([rawBuf, d]); });
  const key = crypto.randomBytes(16).toString('base64');
  raw.write(`GET /api/cast?role=tv&code=RAW234&token=${T.tv} HTTP/1.1\r\nHost: x\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: ${key}\r\nSec-WebSocket-Version: 13\r\n\r\n`);
  const masked = (opcode, text, fin = true) => {
    const p = Buffer.from(text);
    const m = crypto.randomBytes(4);
    const head = p.length < 126 ? Buffer.from([(fin ? 0x80 : 0) | opcode, 0x80 | p.length])
      : Buffer.from([(fin ? 0x80 : 0) | opcode, 0x80 | 126, p.length >> 8, p.length & 255]);
    return Buffer.concat([head, m, Buffer.from(p.map((b, i) => b ^ m[i & 3]))]);
  };
  // Server frames are unmasked; pull every complete frame out of the buffer.
  const frames = () => {
    const out = [];
    let b = rawBuf.subarray(rawBuf.indexOf('\r\n\r\n') + 4);
    while (b.length >= 2) {
      let len = b[1] & 0x7f;
      let at = 2;
      if (len === 126) { len = b.readUInt16BE(2); at = 4; }
      if (b.length < at + len) break;
      out.push({ opcode: b[0] & 0x0f, data: b.subarray(at, at + len) });
      b = b.subarray(at + len);
    }
    return out;
  };
  await quiet();
  const expectedAccept = `Sec-WebSocket-Accept: ${crypto.createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64')}`;
  assert.ok(rawBuf.toString('latin1').includes(expectedAccept), 'accept header matches RFC 6455 key');
  assert.equal(JSON.parse(frames()[0].data).type, 'welcome');
  for (const byte of masked(1, JSON.stringify({ type: 'ping' }))) { raw.write(Buffer.from([byte])); }
  raw.write(Buffer.concat([masked(1, '{"type":'), masked(1, '"ping"}'), masked(0x9, 'hi')].map((f, i) => (i === 0 ? Buffer.from([f[0] & 0x7f, ...f.subarray(1)]) : i === 1 ? Buffer.from([0x80, ...f.subarray(1)]) : f))));
  await quiet();
  const got = frames();
  assert.deepEqual(got.slice(1, 3).map((f) => JSON.parse(f.data)), [{ type: 'pong' }, { type: 'pong' }], 'byte-split frame and fragmented message both parsed');
  assert.deepEqual([got[3].opcode, String(got[3].data)], [0xa, 'hi'], 'ping control frame answered with pong');
  raw.write(masked(0x8, ''));
  await new Promise((r) => raw.once('close', r));
  assert.equal(frames().at(-1).opcode, 0x8, 'close handshake answered');

  server.close();
  server.closeAllConnections?.();

  // Hosted side: Pages Function validates before it touches the Durable Object.
  const fnSource = fs.readFileSync('functions/api/cast.js', 'utf8');
  const { onRequestGet } = await import('data:text/javascript;base64,' + Buffer.from(fnSource).toString('base64'));
  const used = new Map();
  const RATE_LIMIT = { idFromName: (n) => n, get: (id) => ({ fetch: async (url) => {
    const n = (used.get(id) || 0) + 1;
    const ok = n <= Number(new URL(url).searchParams.get('max'));
    if (ok) used.set(id, n);
    return Response.json({ ok });
  } }) };
  let forwarded = 0;
  const CAST_ROOM = { idFromName: (n) => n, get: (id) => ({ fetch: async (req) => { forwarded++; assert.equal(id, 'AB23CD'); assert.equal(new URL(req.url).searchParams.get('code'), 'AB23CD'); return new Response('ok'); } }) };
  const get = (qs, env = { RATE_LIMIT, CAST_ROOM }, upgrade = 'websocket', origin = 'https://iman-stars.com') => onRequestGet({ env, request: new Request(`https://x.test/api/cast?${qs}`,
    { headers: upgrade ? { Upgrade: upgrade, 'CF-Connecting-IP': '9.9.9.9', ...(origin ? { Origin: origin } : {}) } : {} }) });
  const good = `role=host&code=ab23cd&token=${T.host}`;
  assert.equal((await get(good, undefined, null)).status, 426);
  assert.equal((await get(`role=x&code=AB23CD&token=${T.host}`)).status, 400);
  assert.equal((await get(`role=tv&code=AB2OCD&token=${T.host}`)).status, 400);
  assert.equal((await get('role=tv&code=AB23CD&token=nope')).status, 400);
  assert.equal((await get(good, undefined, 'websocket', null)).status, 403, 'upgrade needs a same-site Origin');
  assert.equal((await get(good, undefined, 'websocket', 'https://evil.example')).status, 403);
  assert.equal((await get(good, { RATE_LIMIT })).status, 503);
  assert.deepEqual(await (await get(good, { RATE_LIMIT })).json(), { error: 'cast_unavailable' });
  for (let i = 0; i < 120; i++) assert.equal((await get(good)).status, 200);
  assert.equal((await get(good)).status, 429, '120 upgrades an hour per IP');
  assert.equal(forwarded, 120);
  assert.equal((await get(good, { CAST_ROOM })).status, 429, 'no limiter: refused, never waved through');

  // Durable Object: imports cloudflare:workers, so check its shape and protocol strings statically.
  const doSource = fs.readFileSync('cast-worker/index.js', 'utf8');
  for (const needle of ["from 'cloudflare:workers'", 'export class CastRoom extends DurableObject', 'acceptWebSocket', 'serializeAttachment',
    'webSocketMessage', 'webSocketClose', 'webSocketError', 'async alarm', 'setAlarm', 'export default',
    "4009, 'room_in_use'", "4010, 'replaced'", "4004, 'no_tv'", "4003, 'room_locked'", "4013, 'too_large'", "4000, 'bad_params'"]) {
    assert.ok(doSource.includes(needle), `cast-worker/index.js has ${needle}`);
  }
  assert.ok(doSource.includes(`[${CAST_CHARS}]{6}`) && fnSource.includes(`[${CAST_CHARS}]{6}`), 'same code alphabet and length everywhere');
  assert.ok(doSource.includes("if (room.tvToken !== token && (tvs.length || room.hostToken)) return this.drop(ws, 4009, 'room_in_use');"),
    'hosted rooms refuse a new TV while a phone holds the pairing');
  const tvSrc = fs.readFileSync('js/tv.js', 'utf8');
  const castSrc = fs.readFileSync('js/cast.js', 'utf8');
  assert.ok(tvSrc.includes(`'${CAST_CHARS}'`) && tvSrc.includes('const CODE_LEN = 6;'), 'TV makes 6-character codes');
  assert.ok(castSrc.includes(`'${CAST_CHARS}'`) && castSrc.includes('s.length === 6 &&'), 'phone accepts 6-character codes');
  const toml = fs.readFileSync('cast-worker/wrangler.toml', 'utf8');
  assert.match(toml, /new_sqlite_classes = \["CastRoom"\]/);
  assert.match(toml, /class_name = "RateLimiter"/);
  assert.match(toml, /class_name = "CastRoom"/);

  console.log('cast relay: all checks passed');
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
