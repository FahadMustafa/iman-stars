// Copies only the public game files into dist/ for hosting (never data/, tools/ or server.js).
// Run: node tools/build.js
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const PUBLIC = ['index.html', 'manifest.webmanifest', 'sw.js', 'css', 'js', 'icons'];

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

// A new cache name for every build, so phones pick up the update.
const version = new Date().toISOString().replace(/\D/g, '').slice(0, 14);
const sw = path.join(DIST, 'sw.js');
fs.writeFileSync(sw, fs.readFileSync(sw, 'utf8').replace("const VERSION = 'dev'", `const VERSION = '${version}'`));

// Every question file must be listed in index.html and sw.js, or it won't load (or won't work offline).
const questionFiles = fs.readdirSync(path.join(ROOT, 'js')).filter((f) => /^questions.*\.js$/.test(f));
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const swSrc = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const missing = questionFiles.filter((f) => !html.includes(`js/${f}`) || !swSrc.includes(`js/${f}`));
if (missing.length) {
  console.error(`✗ Add these to index.html and sw.js: ${missing.join(', ')}`);
  process.exit(1);
}

// Cloudflare Pages headers: always check for a fresh page and service worker.
fs.writeFileSync(path.join(DIST, '_headers'), [
  '/',
  '  Cache-Control: no-cache',
  '/index.html',
  '  Cache-Control: no-cache',
  '/sw.js',
  '  Cache-Control: no-cache',
  '/js/*',
  '  Cache-Control: no-cache',
  '/css/*',
  '  Cache-Control: no-cache',
  '/*',
  '  X-Content-Type-Options: nosniff',
  '  Referrer-Policy: same-origin',
  '',
].join('\n'));

console.log(`Built dist/ (version ${version}, ${questionFiles.length} question files)`);
