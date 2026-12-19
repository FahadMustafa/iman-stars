// Tiny local server for Iman Stars. No dependencies — just run: node server.js
// Serves the game and saves game history, profiles and question-review progress to ./data/*.json
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { attachCastRelay } = require('./tools/cast-relay');

const PORT = Number(process.env.PORT) || 5050;
// Set HOST=0.0.0.0 to let a TV on the same Wi-Fi open http://<this-computer>:5050/tv for Cast to Screen.
const HOST = process.env.HOST || '127.0.0.1';
const ROOT = __dirname;
const DATA_DIR = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(ROOT, 'data');

// The only data files the API may touch, and what each starts as.
const STORES = {
  history: [],                                   // list of finished games
  profiles: { players: null, settings: null },   // players + settings
  review: { verified: {}, flags: {} },           // parent question review
};

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.mp3': 'audio/mpeg',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};

fs.mkdirSync(DATA_DIR, { recursive: true });

// The Pages Function is an ES module; load it as one so both servers validate reports the same way.
const reportSource = fs.readFileSync(path.join(ROOT, 'functions', 'api', 'report.js'), 'utf8');
const reportModule = import(`data:text/javascript;base64,${Buffer.from(reportSource).toString('base64')}`);

// Only this computer's own names: a web page elsewhere can't post here, and DNS rebinding finds no matching Host.
// ALLOWED_HOSTS (comma-separated, "name" or "name:port") adds names such as a port-forwarded address.
const ALLOWED_HOSTS = (process.env.ALLOWED_HOSTS || '').split(',').map((h) => h.trim().toLowerCase()).filter(Boolean);
function ownNames() {
  const me = os.hostname().toLowerCase();
  // Read per request: addresses change with DHCP, Wi-Fi and WSL2 or Docker networking.
  const addresses = Object.values(os.networkInterfaces()).flat().map((i) => (i.family === 'IPv6' ? `[${i.address.toLowerCase()}]` : i.address));
  return new Set(['localhost', '127.0.0.1', '[::1]', me, `${me}.local`, ...addresses, ...ALLOWED_HOSTS]);
}
const hostOf = (req) => String(req.headers.host || '').toLowerCase().replace(/\.(?=:|$)/, '');
function trustedHost(req) {
  const host = hostOf(req);
  const [, name, port = '80'] = host.match(/^(.*?)(?::(\d+))?$/);
  return ALLOWED_HOSTS.includes(host) || (Number(port) === PORT && ownNames().has(name));
}
// State changes must come from this site's own page (same Origin as Host) and carry JSON.
const sameOrigin = (req) => String(req.headers.origin || '').toLowerCase() === `http://${String(req.headers.host || '').toLowerCase()}`;
const isJson = (req) => /^application\/json\s*(;|$)/i.test(req.headers['content-type'] || '');

function storePath(name) {
  return path.join(DATA_DIR, `${name}.json`);
}

function readStore(name) {
  try {
    return JSON.parse(fs.readFileSync(storePath(name), 'utf8'));
  } catch {
    return structuredClone(STORES[name]);
  }
}

// Write to a temp file then rename, so a crash mid-write never corrupts the file.
function writeStore(name, value) {
  const file = storePath(name);
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2), 'utf8');
  fs.renameSync(tmp, file);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 2_000_000) {
        reject(new Error('Body too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : null);
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, value) {
  res.writeHead(status, { 'Content-Type': MIME['.json'], 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(value));
}

async function handleApi(req, res, name) {
  // At home there's only one family, so the app skips the family-code step.
  if (name === 'config') return sendJson(res, 200, { multiFamily: false });
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    if (!sameOrigin(req)) return sendJson(res, 403, { error: 'origin' });
    if ((req.method === 'POST' || req.method === 'PUT') && !isJson(req)) return sendJson(res, 415, { error: 'json' });
  }
  if (name === 'report' && req.method === 'POST') {
    // Same checks as the hosted endpoint; reports land in data/reports.json for node tools/reports.js --local.
    const { parseReport } = await reportModule;
    let report = null;
    try {
      report = parseReport(await readBody(req));
    } catch {
      /* falls through to 400 */
    }
    if (!report) return sendJson(res, 400, { error: 'Bad report' });
    const file = path.join(DATA_DIR, 'reports.json');
    const reports = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
    reports.push({ at: new Date().toISOString(), ...report });
    fs.writeFileSync(`${file}.tmp`, JSON.stringify(reports, null, 2));
    fs.renameSync(`${file}.tmp`, file);
    return sendJson(res, 200, { ok: true });
  }
  if (!Object.hasOwn(STORES, name)) return sendJson(res, 404, { error: 'Unknown store' });

  if (req.method === 'GET') return sendJson(res, 200, readStore(name));

  try {
    const body = await readBody(req);
    if (req.method === 'POST' && name === 'history') {
      // Append one finished game; the server owns the list so games are never overwritten.
      // Games sent from a browser that was offline arrive later with their own id and date.
      const history = readStore('history');
      const game = { id: Date.now().toString(36), date: new Date().toISOString(), ...body };
      if (!history.some((g) => g.id === game.id)) history.push(game);
      writeStore('history', history);
      return sendJson(res, 200, history);
    }
    if (req.method === 'DELETE' && name === 'history') {
      writeStore('history', []);
      return sendJson(res, 200, []);
    }
    if (req.method === 'PUT') {
      if (name === 'history' ? !Array.isArray(body) : !body || typeof body !== 'object') {
        return sendJson(res, 400, { error: 'Bad data' });
      }
      writeStore(name, body);
      return sendJson(res, 200, body);
    }
    return sendJson(res, 405, { error: 'Method not allowed' });
  } catch (e) {
    return sendJson(res, 400, { error: String(e.message || e) });
  }
}

function serveAudio(res, urlPath) {
  const narrationDir = path.join(ROOT, '.narration');
  if (urlPath === '/audio/index.json') {
    const manifestPath = path.join(narrationDir, 'manifest.json');
    fs.readFile(manifestPath, 'utf8', (err, text) => {
      if (err) { res.writeHead(404); return res.end('Not found'); }
      try {
        const m = JSON.parse(text);
        const compact = {};
        for (const [qid, fields] of Object.entries(m.questions || {})) {
          const { level, ...rest } = fields;
          compact[qid] = rest;
        }
        res.writeHead(200, { 'Content-Type': MIME['.json'], 'Cache-Control': 'no-cache' });
        res.end(JSON.stringify(compact));
      } catch {
        res.writeHead(500);
        res.end('Bad narration manifest');
      }
    });
    return;
  }
  const match = urlPath.match(/^\/audio\/([0-9a-f]{24}\.mp3)$/);
  if (!match) { res.writeHead(404); return res.end('Not found'); }
  fs.readFile(path.join(narrationDir, match[1]), (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': MIME['.mp3'], 'Cache-Control': 'public, max-age=31536000, immutable' });
    res.end(data);
  });
}

function serveStatic(req, res, urlPath) {
  if (urlPath.startsWith('/audio/')) return serveAudio(res, urlPath);
  let rel;
  try {
    rel = urlPath === '/' ? 'index.html' : urlPath === '/tv' ? 'tv.html' : decodeURIComponent(urlPath).replace(/^\/+/, '');
  } catch {
    res.writeHead(400);
    return res.end('Bad request');
  }
  const file = path.normalize(path.join(ROOT, rel));
  // Never serve outside the project or the data folder directly.
  const top = path.relative(ROOT, file).split(path.sep)[0];
  if (!['index.html', 'tv.html', 'manifest.webmanifest', 'sw.js', 'js', 'css', 'icons'].includes(top)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404);
      return res.end('Not found');
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  if (!trustedHost(req)) {
    res.writeHead(421);
    return res.end('Misdirected request');
  }
  const { pathname } = new URL(req.url, 'http://localhost');
  const api = pathname.match(/^\/api\/([a-z]+)$/);
  if (api) return handleApi(req, res, api[1]);
  serveStatic(req, res, pathname);
});
attachCastRelay(server, { allow: (req) => trustedHost(req) && sameOrigin(req) }); // WebSocket upgrades on /api/cast pair a TV with a controller

// By default only listen on this computer — nothing is exposed to the network.
server.listen(PORT, HOST, () => {
  console.log(`Iman Stars is running: http://${HOST === '127.0.0.1' ? 'localhost' : HOST}:${PORT}`);
  console.log(`Saving games to: ${DATA_DIR}`);
});
