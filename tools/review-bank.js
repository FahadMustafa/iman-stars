const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { reviewContent } = require('../js/publisher');
const folder = path.join(__dirname, 'review');

function fingerprint(q) {
  return createHash('sha256').update(reviewContent(q)).digest('hex');
}

function inspect(bank, rows) {
  const questions = new Map(bank.map(q => [q.id, q]));
  const seen = new Set(), approved = {}, stale = [], withheld = [];
  for (const row of rows) {
    const { id, disposition, fingerprint: hash } = row;
    if (seen.has(id)) throw Error(`Duplicate review for ${id}`);
    seen.add(id);
    if (!['approved','pending','withheld'].includes(disposition)) throw Error(`Invalid disposition for ${id}`);
    if (disposition === 'withheld') withheld.push(id);
    if (disposition !== 'approved') continue;
    if (![row.locator,row.finding,row.evidence].every(v => typeof v === 'string' && v.trim())) {
      throw Error(`Missing source, finding or approval evidence for ${id}`);
    }
    if (!questions.has(id) || fingerprint(questions.get(id)) !== hash) stale.push(id);
    else approved[id] = hash;
  }
  return { approved, stale, withheld };
}

function requirePools(bank, approved) {
  const ready = bank.filter(q => Object.hasOwn(approved, q.id));
  const missing = [];
  for (const level of [1,2,3]) {
    for (const type of ['mcq','tf','who','order']) {
      if (!ready.some(q => q.type === type && q.level === level)) missing.push(`${type} L${level}`);
    }
  }
  for (const cat of new Set(bank.map(q => q.cat))) if (!ready.some(q => q.cat === cat)) missing.push(cat);
  if (missing.length) throw Error(`Empty approved pools: ${missing.join(', ')}`);
}

function review(bank, initialise) {
  if (initialise) fs.mkdirSync(folder, { recursive: true });
  const rows = [];
  for (const cat of new Set(bank.map(q => q.cat))) {
    const file = path.join(folder, cat + '.json');
    const entries = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
    const questions = bank.filter(q => q.cat === cat);
    if (initialise) {
      for (const q of questions) {
        if (!entries.some(row => row.id === q.id)) {
          entries.push({ id:q.id, fingerprint:fingerprint(q), disposition:'pending', locator:'', finding:'', evidence:'' });
        }
      }
      fs.writeFileSync(file, '[\n' + entries.map(row => '  ' + JSON.stringify(row)).join(',\n') + '\n]\n');
    }
    for (const row of entries) {
      if (!questions.some(q => q.id === row.id)) throw Error(`Unknown question ${row.id} in ${cat}`);
      rows.push(row);
    }
  }
  return inspect(bank, rows);
}

module.exports = { fingerprint, inspect, requirePools, review };
