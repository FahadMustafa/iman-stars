// Checks every question file for format mistakes. Run: node tools/validate-questions.js
// Optional: pass file names to check only those (the rest are still loaded for duplicate checks).
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const JS = path.join(__dirname, '..', 'js');
const CATS = ['quran', 'prophets', 'seerah', 'companions', 'aqeedah', 'worship', 'fiqh', 'adab', 'places'];
const TYPES = ['mcq', 'tf', 'who', 'order'];

const files = fs.readdirSync(JS).filter((f) => /^questions.*\.js$/.test(f))
  .sort((a, b) => (a === 'questions.js' ? -1 : b === 'questions.js' ? 1 : a.localeCompare(b)));
const only = process.argv.slice(2).filter(a => !a.startsWith('--')).map((f) => path.basename(f));

const ctx = { QUESTIONS: [] };
vm.createContext(ctx);
const origin = {};
for (const f of files) {
  const before = ctx.QUESTIONS.length;
  try {
    vm.runInContext(fs.readFileSync(path.join(JS, f), 'utf8').replace(/^const QUESTIONS\s*=/m, 'QUESTIONS ='), ctx, { filename: f });
  } catch (e) {
    console.error(`✗ ${f}: ${e.message}`);
    process.exitCode = 1;
    continue;
  }
  ctx.QUESTIONS.slice(before).forEach((q) => { origin[q.id + '#' + ctx.QUESTIONS.indexOf(q)] = f; q.__file = f; });
}

const problems = [];
const seenIds = new Map();
const seenText = new Map();
const isStr = (s) => typeof s === 'string' && s.trim().length > 0;
const bi = (o) => o && isStr(o.ar) && isStr(o.en);
const biArr = (o, n) => o && Array.isArray(o.ar) && Array.isArray(o.en) && o.ar.length === o.en.length &&
  (n == null || o.ar.length === n) && o.ar.every(isStr) && o.en.every(isStr);

for (const q of ctx.QUESTIONS) {
  const where = `${q.__file} ${q.id}`;
  const bad = (msg) => problems.push({ file: q.__file, msg: `${where}: ${msg}` });
  if (!/^[123]-\d+$/.test(q.id || '')) bad('id must look like "2-101"');
  else if (Number(q.id[0]) !== q.level) bad('id prefix must match level');
  if (seenIds.has(q.id)) bad(`duplicate id (also in ${seenIds.get(q.id)})`);
  seenIds.set(q.id, q.__file);
  if (![1, 2, 3].includes(q.level)) bad('level must be 1, 2 or 3');
  if (!TYPES.includes(q.type)) bad(`type must be one of ${TYPES.join(', ')}`);
  if (!CATS.includes(q.cat)) bad(`cat must be one of ${CATS.join(', ')}`);
  if (!bi(q.explain)) bad('explain.ar / explain.en missing');
  if (!bi(q.source)) bad('source.ar / source.en missing');
  if (q.type === 'mcq') {
    if (!bi(q.q)) bad('q.ar / q.en missing');
    if (!biArr(q.options, 4)) bad('options needs 4 ar + 4 en');
    if (q.answer !== 0) bad('answer must be 0 (options are shuffled when shown)');
  }
  if (q.type === 'tf') {
    if (!bi(q.q)) bad('q.ar / q.en missing');
    if (typeof q.answer !== 'boolean') bad('answer must be true or false');
  }
  if (q.type === 'who') {
    if (!biArr(q.clues, 3)) bad('clues needs 3 ar + 3 en');
    if (!biArr(q.options, 4)) bad('options needs 4 ar + 4 en');
    if (q.answer !== 0) bad('answer must be 0');
  }
  if (q.type === 'order') {
    if (!bi(q.q)) bad('q.ar / q.en missing');
    if (!biArr(q.items, 4)) bad('items needs 4 ar + 4 en, in the correct order');
  }
  if (q.options && biArr(q.options)) {
    for (const lang of ['ar', 'en']) {
      if (new Set(q.options[lang].map((o) => o.trim())).size !== q.options[lang].length) bad(`duplicate ${lang} options`);
    }
  }
  const text = (q.q?.en || q.clues?.en?.join(' ') || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  if (text && seenText.has(text)) bad(`same English text as ${seenText.get(text)}`);
  seenText.set(text, q.id);
}

const shown = only.length ? problems.filter((p) => only.includes(p.file)) : problems;
shown.forEach((p) => console.error('✗ ' + p.msg));

const count = (list, key) => list.reduce((m, q) => ((m[key(q)] = (m[key(q)] || 0) + 1), m), {});
const list = only.length ? ctx.QUESTIONS.filter((q) => only.includes(q.__file)) : ctx.QUESTIONS;
console.log(`${list.length} questions checked${only.length ? ` (${only.join(', ')})` : ''}, ${shown.length} problems`);
console.log('by type:', count(list, (q) => q.type));
console.log('by level:', count(list, (q) => q.level));
console.log('by category:', count(list, (q) => q.cat));
const tf = list.filter((q) => q.type === 'tf');
if (tf.length) console.log(`true/false balance: ${tf.filter((q) => q.answer).length} true, ${tf.filter((q) => !q.answer).length} false`);
if (shown.length) process.exitCode = 1;

if (!only.length && !process.exitCode) {
  const { review, requirePools } = require('./review-bank');
  const release = process.argv.includes('--release');
  try {
    const { approved, stale, withheld } = review(list, process.argv.includes('--init-review'));
    const ready = list.filter(q => Object.hasOwn(approved,q.id));
    console.log(`Publisher approval: ${ready.length}/${list.length}, withheld: ${withheld.length}`);
    console.log('Eligible by type, level and category:', ...['type','level','cat'].map(k => count(ready,q => q[k])));
    if (stale.length) throw Error('Stale approvals: ' + stale.join(', '));
    if (release) requirePools(list, approved);
    if (process.argv.includes('--generate') || process.argv.includes('--init-review')) {
      const target = release ? path.join(JS, '..', 'dist','js') : JS;
      fs.writeFileSync(path.join(target,'approvals.js'), `// Generated by tools/validate-questions.js\nconst PUBLISHER = ${JSON.stringify({release, approved})};\n`);
      if (release) {
        // Keep pending and withheld content out of the public assets, including the review UI.
        for (const file of files) {
          const data = ready.filter(q => q.__file === file).map(({__file,...q}) => q);
          const src = file === 'questions.js' ? `const QUESTIONS = ${JSON.stringify(data)};` : `QUESTIONS.push(...${JSON.stringify(data)});`;
          fs.writeFileSync(path.join(target, file), src + '\n');
        }
      }
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
