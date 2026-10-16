// Tiny local server for Iman Stars. No dependencies — just run: node server.js
// Serves the game and saves game history, profiles and question-review progress to ./data/*.json
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 5050;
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
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};

fs.mkdirSync(DATA_DIR, { recursive: true });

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
      if (body.length > 2_000_000) reject(new Error('Body too large'));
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
  if (!(name in STORES)) return sendJson(res, 404, { error: 'Unknown store' });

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

function serveStatic(req, res, urlPath) {
  const rel = urlPath === '/' ? 'index.html' : decodeURIComponent(urlPath).replace(/^\/+/, '');
  const file = path.normalize(path.join(ROOT, rel));
  // Never serve outside the project or the data folder directly.
  const top = path.relative(ROOT, file).split(path.sep)[0];
  if (!file.startsWith(ROOT) || ['data', 'tools', 'functions', 'dist', 'node_modules', 'server.js', 'wrangler.toml'].includes(top)) {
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
  const { pathname } = new URL(req.url, `http://${req.headers.host}`);
  const api = pathname.match(/^\/api\/([a-z]+)$/);
  if (api) return handleApi(req, res, api[1]);
  serveStatic(req, res, pathname);
});

// Only listen on this computer — nothing is exposed to the network.
server.listen(PORT, '127.0.0.1', () => {
  console.log(`Iman Stars is running: http://localhost:${PORT}`);
  console.log(`Saving games to: ${DATA_DIR}`);
});
