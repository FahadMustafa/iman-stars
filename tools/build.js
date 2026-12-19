// Copies only the public game files into dist/ for hosting (never data/, tools/ or server.js).
// Run: node tools/build.js
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const PUBLIC = ['index.html', 'tv.html', 'manifest.webmanifest', 'sw.js', 'robots.txt', 'sitemap.xml', 'css', 'js', 'icons'];

const release = process.argv.includes('--release');
const validate = (...flags) => {
  const result = require('node:child_process').spawnSync(process.execPath,
    [path.join(__dirname, 'validate-questions.js'), ...flags], { stdio: 'inherit' });
  if (result.status !== 0) process.exit(1);
};
validate(...(release ? ['--release'] : ['--generate']));

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST);
for (const item of PUBLIC) fs.cpSync(path.join(ROOT, item), path.join(DIST, item), { recursive: true });

if (release) validate('--release', '--generate');

// Bundle approved Arabic narration clips + compact client index when local .narration/ exists.
let audioSummary = '';
const narrationDir = path.join(ROOT, '.narration');
const narrationTool = path.join(__dirname, 'narration.js');
if (fs.existsSync(narrationDir) && fs.existsSync(narrationTool)) {
  const { plan } = require('./narration');
  const bank = plan();
  const audioDist = path.join(DIST, 'audio');
  fs.mkdirSync(audioDist, { recursive: true });
  const compact = {};
  const clipIds = new Set();
  for (const [qid, fields] of Object.entries(bank.questions)) {
    const { level, ...rest } = fields;
    compact[qid] = rest;
    for (const val of Object.values(rest)) {
      for (const id of Array.isArray(val) ? val : [val]) clipIds.add(id);
    }
  }
  const missingClips = [];
  let audioBytes = 0;
  for (const id of clipIds) {
    const src = path.join(narrationDir, `${id}.mp3`);
    if (!fs.existsSync(src)) { missingClips.push(id); continue; }
    fs.copyFileSync(src, path.join(audioDist, `${id}.mp3`));
    audioBytes += fs.statSync(src).size;
  }
  if (missingClips.length) {
    console.error(`✗ Missing ${missingClips.length} narration clip(s) in .narration/: ${missingClips.slice(0, 5).join(', ')}`);
    process.exit(1);
  }
  fs.writeFileSync(path.join(audioDist, 'index.json'), JSON.stringify(compact));
  audioSummary = `, ${clipIds.size} audio clips (${(audioBytes / 1024 / 1024).toFixed(1)} MB)`;
}

// A new cache name for every build, so phones pick up the update.
const version = new Date().toISOString().replace(/\D/g, '').slice(0, 14);
const sw = path.join(DIST, 'sw.js');
fs.writeFileSync(sw, fs.readFileSync(sw, 'utf8').replace("const VERSION = 'dev'", `const VERSION = '${version}'`));

// Every question file must be listed in index.html, tv.html and sw.js, or it won't load (or won't work offline).
const questionFiles = fs.readdirSync(path.join(ROOT, 'js')).filter((f) => /^questions.*\.js$/.test(f));
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const tvHtml = fs.readFileSync(path.join(ROOT, 'tv.html'), 'utf8');
const swSrc = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const missing = questionFiles.filter((f) => !html.includes(`js/${f}`) || !tvHtml.includes(`js/${f}`) || !swSrc.includes(`js/${f}`));
if (missing.length) {
  console.error(`✗ Add these to index.html, tv.html and sw.js: ${missing.join(', ')}`);
  process.exit(1);
}

// Scripts only from this site, so injected markup can't run. Templates set colours with style="--player:…",
// which older TV browsers only allow through style-src (they ignore style-src-attr).
const CSP = ["default-src 'self'", "script-src 'self'", "style-src 'self' 'unsafe-inline'", "img-src 'self'", "font-src 'self'",
  "connect-src 'self' wss://iman-stars.com wss://iman-stars.pages.dev wss://*.iman-stars.pages.dev",
  "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'"].join('; ');

// Cloudflare Pages headers: always check for a fresh page and service worker.
fs.writeFileSync(path.join(DIST, '_headers'), [
  '/',
  '  Cache-Control: no-cache',
  '/index.html',
  '  Cache-Control: no-cache',
  '/tv',
  '  Cache-Control: no-cache',
  '/tv.html',
  '  Cache-Control: no-cache',
  '/sw.js',
  '  Cache-Control: no-cache',
  '/js/*',
  '  Cache-Control: no-cache',
  '/css/*',
  '  Cache-Control: no-cache',
  '/audio/index.json',
  '  Cache-Control: no-cache',
  '/audio/*.mp3',
  '  Cache-Control: public, max-age=31536000, immutable',
  '/*',
  '  X-Content-Type-Options: nosniff',
  '  Referrer-Policy: same-origin',
  `  Content-Security-Policy: ${CSP}`,
  // Keep search engines on https://iman-stars.com; iman-stars.pages.dev stays playable (preview builds are noindex by default) for existing families.
  'https://:project.pages.dev/*',
  '  X-Robots-Tag: noindex',
  '',
].join('\n'));

// Pages Functions run only for the page (www redirect) and the API, never for audio or other static files.
fs.writeFileSync(path.join(DIST, '_routes.json'), JSON.stringify({ version: 1, include: ['/', '/api/*'], exclude: [] }));

console.log(`Built dist/ (version ${version}, ${questionFiles.length} question files${audioSummary})`);
