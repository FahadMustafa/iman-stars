// Local server.js: only this computer's Host names, same-origin JSON for writes, and no crashes on odd paths.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const net = require('node:net');
const { spawn } = require('node:child_process');

const PORT = 20000 + Math.floor(Math.random() * 20000);
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'iman-server-'));
const server = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], {
  env: { ...process.env, PORT: String(PORT), HOST: '127.0.0.1', DATA_DIR: dataDir, ALLOWED_HOSTS: 'Quiz.Home.Arpa, fwd.example:8080' }, stdio: ['ignore', 'pipe', 'pipe'],
});
let stderr = '';
server.stderr.on('data', (d) => { stderr += d; });

const ask = (method, url, { host = `localhost:${PORT}`, origin, type, body } = {}) => new Promise((resolve, reject) => {
  const headers = { Host: host };
  if (origin) headers.Origin = origin;
  if (type) headers['Content-Type'] = type;
  const req = http.request({ host: '127.0.0.1', port: PORT, method, path: url, headers }, (res) => {
    let text = '';
    res.on('data', (d) => { text += d; });
    res.on('end', () => resolve({ status: res.statusCode, text }));
  });
  req.on('error', reject);
  req.end(body);
});

(async () => {
  try {
    await new Promise((resolve, reject) => {
      server.stdout.on('data', (d) => { if (String(d).includes('running')) resolve(); });
      server.on('exit', () => reject(new Error(`server exited: ${stderr}`)));
    });
    const self = `http://localhost:${PORT}`;
    const game = JSON.stringify({ id: 'g1', players: [] });

    assert.equal((await ask('GET', '/')).status, 200);
    assert.equal((await ask('GET', '/', { host: `127.0.0.1:${PORT}` })).status, 200);
    assert.equal((await ask('GET', '/', { host: `evil.example:${PORT}` })).status, 421, 'DNS rebinding: unknown Host refused');
    assert.equal((await ask('GET', '/api/history', { host: 'localhost:9' })).status, 421);
    // This computer's own names, in any case, plus its current addresses and ALLOWED_HOSTS.
    const me = os.hostname();
    const lan = Object.values(os.networkInterfaces()).flat().find((i) => !i.internal && i.family === 'IPv4');
    for (const host of [`LOCALHOST:${PORT}`, `${me}:${PORT}`, `${me.toUpperCase()}.local:${PORT}`, `localhost.:${PORT}`, `[::1]:${PORT}`,
      `quiz.home.arpa:${PORT}`, 'fwd.example:8080', ...(lan ? [`${lan.address}:${PORT}`] : [])]) {
      assert.equal((await ask('GET', '/', { host })).status, 200, host);
    }
    assert.equal((await ask('GET', '/', { host: 'fwd.example:9090' })).status, 421, 'a name:port entry allows only that port');
    assert.equal((await ask('GET', '/', { host: `${me}.evil.example:${PORT}` })).status, 421);
    assert.equal((await ask('POST', '/api/history', { host: `LOCALHOST:${PORT}`, origin: self, type: 'application/json', body: game })).status, 200, 'Origin compared case-insensitively');

    assert.equal((await ask('POST', '/api/history', { origin: self, type: 'application/json', body: game })).status, 200);
    assert.equal((await ask('POST', '/api/history', { type: 'application/json', body: game })).status, 403, 'no Origin');
    assert.equal((await ask('POST', '/api/history', { origin: 'http://evil.example', type: 'text/plain', body: game })).status, 403);
    assert.equal((await ask('POST', '/api/history', { origin: self, type: 'text/plain', body: game })).status, 415, 'simple form posts refused');
    assert.equal((await ask('PUT', '/api/profiles', { origin: self, type: 'application/json; charset=utf-8', body: '{"players":[]}' })).status, 200);
    assert.equal(JSON.parse((await ask('GET', '/api/history')).text).length, 1);

    assert.equal((await ask('GET', '/api/constructor')).status, 404, 'prototype names are not stores');
    assert.equal((await ask('GET', '/api/tostring')).status, 404);
    assert.equal((await ask('GET', '/%E0%A4%A')).status, 400, 'malformed escapes answer 400');
    assert.equal((await ask('GET', '/')).status, 200, 'and the server is still up');

    // Cast relay upgrades need this site's Origin too.
    const upgrade = (origin) => new Promise((resolve) => {
      const sock = net.connect(PORT, '127.0.0.1', () => sock.write(`GET /api/cast?role=tv&code=AB23CD&token=tv-token-aaaaaaaa HTTP/1.1\r\nHost: localhost:${PORT}\r\n`
        + `${origin ? `Origin: ${origin}\r\n` : ''}Upgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\nSec-WebSocket-Version: 13\r\n\r\n`));
      sock.once('data', (d) => { resolve(String(d).split('\r\n')[0]); sock.destroy(); });
    });
    assert.match(await upgrade('http://evil.example'), / 403 /);
    assert.match(await upgrade(null), / 403 /);
    assert.match(await upgrade(self), / 101 /);
    assert.equal(stderr, '', 'no unhandled errors');
    console.log('Local server host, origin, JSON and path checks passed');
  } finally {
    server.kill();
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
