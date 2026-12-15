'use strict';
const assert = require('node:assert/strict');
const { plan, linesFor, hasSpeech, script } = require('./narration');
const bank = plan();
assert.ok(bank.questions['1-01'].q);
assert.equal(bank.questions['1-01'].options.length, 4);
assert.ok(bank.questions['1-01'].options.every(id => bank.lines[id]));
assert.ok(Object.keys(bank.questions).length>0);
assert.equal(linesFor({type:'tf',q:{ar:'مثال'}}).options.join('|'), 'صح|خطأ');
assert.deepEqual(linesFor({type:'who',clues:{ar:['أ','ب','ج']},options:{ar:['أ']}}).clues,['أ','ب','ج']);
assert.deepEqual(linesFor({type:'order',q:{ar:'رتب'},items:{ar:['ب','أ']}}).items,['ب','أ']);
assert.equal(script("يس"),"يَا سِين.");
assert.equal(script("12"),"اثنا عشر.");
assert.equal(script("2 هـ"),"السنة الثانية للهجرة.");
assert.match(script('النبي ﷺ'), /صلّى الله/);
assert.equal(script('كم عدد أركان الإسلام؟'), 'كم عددُ أركانِ الإسلام؟');
const ids = Object.keys(bank.lines);
assert.equal(new Set(Object.values(bank.lines)).size,ids.length);
const sound = Buffer.alloc(24000,10), quiet = Buffer.alloc(48000);
const pcm = Buffer.concat([quiet,sound,quiet,sound,quiet]);
assert.equal(hasSpeech(pcm),true);
assert.equal(hasSpeech(quiet),false);
assert.equal(hasSpeech(Buffer.alloc(480000,10), 'اثنا عشر.'),false);
assert.equal(hasSpeech(sound.subarray(0,300)),false);
console.log('Narration planning and audio checks passed');
const { freeKey, nextDay } = require('./narration');
for (const iso of ['2026-12-16T07:58:00Z','2026-07-16T06:58:00Z']) {
  const now = Date.parse(iso);
  assert.equal(nextDay(now),now+3*60000);
}
async function checkAccess() {
  const cfg = { project:'test-voice', number:'123', keyName:'projects/123/locations/global/keys/id' };
  const check = (...results)=>freeKey(cfg,'fake-token',async ()=>({ok:true,json:async ()=>results.shift()}));
  await assert.rejects(check({billingEnabled:true}),/billing disabled/);
  await assert.rejects(check({}),/billing disabled/);
  await assert.rejects(check({billingEnabled:false},{}),/restricted/);
  const restricted = {restrictions:{apiTargets:[{service:'generativelanguage.googleapis.com'}]}};
  assert.equal(await check({billingEnabled:false},restricted,{keyString:'dummy'}),'dummy');
  await assert.rejects(freeKey({...cfg,number:'124'},'dummy'),/Invalid narration project/);
  console.log('Free project and quota checks passed');
}

// Client Narrator sequence planner and silence-trim checks
const { Narrator } = require('../js/narrator');
const idx = {
  m1: { q: 'qm1', options: ['a0', 'a1', 'a2', 'a3'] },
  t1: { q: 'qt1', options: ['sah', 'khata'] },
  o1: { q: 'qo1', items: ['i0', 'i1', 'i2', 'i3'] },
  w1: { clues: ['c0', 'c1', 'c2'], options: ['o0', 'o1', 'o2', 'o3'] },
};
// MCQ respects shuffled order and skips eliminated choices (50/50 or steal)
assert.deepEqual(
  Narrator.clipSequence(idx, { id: 'm1', type: 'mcq' }, { order: [2, 0, 3, 1], eliminated: [0, 3] }).map((s) => s.id),
  ['qm1', 'a2', 'a1'],
);
// TF always reads question then sah, khata
assert.deepEqual(
  Narrator.clipSequence(idx, { id: 't1', type: 'tf' }, { order: null }).map((s) => s.id),
  ['qt1', 'sah', 'khata'],
);
// Order respects shuffled item order
assert.deepEqual(
  Narrator.clipSequence(idx, { id: 'o1', type: 'order' }, { order: [3, 1, 0, 2] }).map((s) => s.id),
  ['qo1', 'i3', 'i1', 'i0', 'i2'],
);
// Who full read shows clues up to cluesShown then active shuffled options
assert.deepEqual(
  Narrator.clipSequence(idx, { id: 'w1', type: 'who' }, { cluesShown: 2, order: [1, 3, 0, 2], eliminated: [3] }).map((s) => s.id),
  ['c0', 'c1', 'o1', 'o0', 'o2'],
);
// Who incremental clue plays only the newly revealed clue
assert.deepEqual(
  Narrator.clipSequence(idx, { id: 'w1', type: 'who' }, { cluesShown: 2, order: [1, 3, 0, 2] }, { onlyClue: 1 }).map((s) => s.id),
  ['c1'],
);
// Missing question returns null so caller falls back cleanly
assert.equal(Narrator.clipSequence(idx, { id: 'missing', type: 'mcq' }, {}), null);
// Silence trim strips leading/trailing silence while keeping padding
const sr = 24000;
const buf = new Float32Array(sr * 2);
buf.fill(0.25, sr * 0.5, sr * 1.2);
const bounds = Narrator.trimBounds(buf, sr);
assert.ok(bounds.offset >= 0.43 && bounds.offset <= 0.45, `unexpected offset ${bounds.offset}`);
assert.ok(bounds.duration >= 0.84 && bounds.duration <= 0.86, `unexpected duration ${bounds.duration}`);
console.log('Narrator sequence and trim checks passed');

checkAccess().catch(e=>{console.error(e);process.exitCode=1;});
