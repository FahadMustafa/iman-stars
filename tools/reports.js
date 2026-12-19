// Question reports sent by players, grouped by question: node tools/reports.js
// --local reads data/reports.json (node server.js) instead of the hosted KV store.
// Reports raised on an older revision are marked stale: that question has changed since.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { spawnSync } = require('child_process');
const { revisionOf } = require('../js/publisher.js');

const ROOT = path.join(__dirname, '..');

function loadQuestions() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const ctx = vm.createContext({});
  for (const src of html.match(/js\/questions[\w-]*\.js/g)) vm.runInContext(fs.readFileSync(path.join(ROOT, src), 'utf8'), ctx);
  return Object.fromEntries(vm.runInContext('QUESTIONS', ctx).map((q) => [q.id, q]));
}

function loadReports() {
  if (process.argv.includes('--local')) {
    const file = path.join(ROOT, 'data', 'reports.json');
    return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
  }
  const { kvId } = JSON.parse(fs.readFileSync(path.join(ROOT, '.deploy-state.json'), 'utf8'));
  const res = spawnSync(`npx --yes wrangler@4 kv key list --namespace-id ${kvId} --prefix report: --remote`,
    { cwd: ROOT, shell: true, encoding: 'utf8' });
  if (res.status !== 0) {
    console.error(res.stdout, res.stderr);
    process.exit(1);
  }
  // Key names are report:<ISO time>:<random>; the report itself is the key's metadata.
  return JSON.parse(res.stdout.slice(res.stdout.indexOf('['))).map((k) => ({ at: k.name.split(':').slice(1, -1).join(':'), ...k.metadata }));
}

// Notes are typed by anyone: drop escape sequences and control characters so they can't drive the terminal.
const printable = (text) => String(text).replace(/\x1b\[[0-?]*[ -/]*[@-~]|\x1b\][^\x07\x1b]*(\x07|\x1b\\)?|[\p{Cc}\u2028\u2029\u202a-\u202e\u2066-\u2069]/gu, '');

// Pure grouping, exported for tools/test-reports.js.
function summarize(reports, byId) {
  const groups = {};
  for (const r of reports) {
    const g = (groups[r.id] ||= { id: r.id, count: 0, reasons: {}, notes: [], stale: 0, latest: '' });
    if (!byId[r.id]) g.unknown = true;
    else if (r.revision !== revisionOf(byId[r.id])) { g.stale++; continue; }
    g.count++;
    for (const reason of r.reasons) g.reasons[reason] = (g.reasons[reason] || 0) + 1;
    if (r.note) g.notes.push(`[${printable(r.language)}] ${printable(r.note)}`);
    if (r.at > g.latest) g.latest = r.at;
  }
  return Object.values(groups).sort((a, b) => b.count - a.count || b.latest.localeCompare(a.latest));
}

if (require.main === module) {
  const byId = loadQuestions();
  const groups = summarize(loadReports(), byId);
  if (!groups.length) console.log('No reports yet.');
  for (const g of groups) {
    const q = byId[g.id];
    const reasons = printable(Object.entries(g.reasons).map(([r, n]) => `${r} ×${n}`).join(', '));
    console.log(`\n${printable(g.id)}${g.unknown ? ' (unknown id)' : ''}: ${g.count} open${g.stale ? `, ${g.stale} stale` : ''}${reasons ? ` — ${reasons}` : ''}`);
    if (q) console.log(`  ${q.q.ar}\n  ${q.q.en}`);
    for (const n of g.notes) console.log(`  • ${n}`);
  }
}

module.exports = { summarize, printable };
