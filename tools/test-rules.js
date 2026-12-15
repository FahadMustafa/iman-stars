// Rule checks for the Final Challenge, mystery stars, ranks and settings migration. Run: node tools/test-rules.js
// Loads the browser scripts into a sandbox with a stub DOM and in-memory storage; touches no saved data.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const root = path.join(__dirname, '..');
const el = () => ({ getContext: () => new Proxy({}, { get: () => () => {} }), innerHTML: '', textContent: '', style: {}, classList: { add() {}, remove() {}, toggle() {} }, querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, setAttribute() {} });
const doc = { getElementById: el, querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, createElement: el, documentElement: el(), body: el() };
const mem = {};
const ctx = vm.createContext({
  console, setTimeout: (f) => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, Promise, Date, Math, JSON,
  document: doc, window: {}, navigator: {}, location: { search: '', hash: '', pathname: '/' }, history: { replaceState() {} },
  localStorage: { getItem: (k) => mem[k] ?? null, setItem: (k, v) => { mem[k] = String(v); }, removeItem: (k) => { delete mem[k]; } },
  fetch: async () => { throw new Error('offline in tests'); }, confirm: () => true, TextEncoder, crypto: require('crypto').webcrypto,
});
ctx.window = ctx; ctx.addEventListener = () => {}; ctx.matchMedia = () => ({ matches: false, addEventListener() {} });
const scripts = fs.readFileSync(path.join(root, 'index.html'), 'utf8').match(/js\/[\w-]+\.js/g);
for (const s of scripts) vm.runInContext(fs.readFileSync(path.join(root, s), 'utf8'), ctx, { filename: s });
const run = (code) => vm.runInContext(code, ctx);
run(`go = (s) => { S.screen = s; }; render = () => {}; Sound.setEnabled(false); FX.vibrate = () => {}; FX.burstFrom = () => {};
  startTimer = () => {}; stopTimer = () => {}; after = () => {}; readQuestion = () => {};`);

let checks = 0;
const ok = (cond, msg) => { assert.ok(cond, msg); checks++; };

function setup(levels) {
  run(`S.history = []; S.settings = { ...DEFAULT_SETTINGS, timer: false };
    S.players = ${JSON.stringify(levels)}.map((level, i) => ({ id: 'p' + i, name: 'P' + i, avatar: '🦁', level, lang: i % 2 ? 'en' : 'ar' }));`);
}

// Plays the Final Challenge round of a quick game with one tier and outcome per player.
function playChallenge(levels, choose) {
  setup(levels);
  run(`startGame(QUICK_GAME); S.game.r = S.game.rounds.length - 1; S.game.t = 0;`);
  ok(run(`curRound().type`) === 'challenge', 'challenge is the final round');
  const before = run(`({ ...S.game.scores })`);
  const n = run(`curRound().turns.length`);
  ok(n === levels.length, `every one of ${levels.length} players gets a challenge turn`);
  for (let k = 0; k < n; k++) {
    run(`S.game.t = ${k}`);
    const pid = run(`curTurn().pid`);
    const { tier, mode } = choose(Number(pid.slice(1)));
    run(`ACTIONS.chooseTier({ value: '${tier}' }); ACTIONS.chooseTier({ value: 'super' });`); // repeat tap ignored
    ok(run(`curTurn().tier`) === tier, 'first tier tap wins');
    const order = run(`curTurn().order.slice()`);
    ok(order.length === run(`CHALLENGE_TIERS.${tier}.choices`), `${tier} shows the right number of choices`);
    ok(order.includes(run(`byId[curTurn().qid].answer`)), 'right answer always offered');
    run(`render()`); ok(JSON.stringify(run(`curTurn().order`)) === JSON.stringify(order), 'order stable across rerenders');
    ok(run(`byId[curTurn().qid].level`) === run(`playerById(curTurn().pid).level`), 'question at the player\'s level');
    const value = mode === 'right' ? run(`byId[curTurn().qid].answer`) : mode === 'wrong' ? order.find((i) => i !== run(`byId[curTurn().qid].answer`)) : null;
    run(`answer(${JSON.stringify(value)}); answer(${JSON.stringify(value)});`); // second call is a repeat tap
    ok(!run(`String(VIEWS.question()).includes('data-action="fifty"')`), 'no 50:50 in the finale');
  }
  const after = run(`({ ...S.game.scores })`);
  return { before, after, ids: Object.keys(before) };
}

// Tiers, no deductions, timeouts, repeat taps, 2 to 6 mixed-level players (including level-3 adults).
const tiers = ['my', 'up', 'super'];
const pts = { my: 10, up: 20, super: 30 };
for (const levels of [[1, 3], [3, 3, 3], [1, 2, 3, 1], [2, 2, 1, 3, 3], [1, 1, 2, 2, 3, 3]]) {
  const plan = levels.map((_, k) => ({ tier: tiers[k % 3], mode: ['right', 'wrong', 'timeout'][Math.floor(k / 3) % 3 === 0 ? k % 3 === 2 ? 0 : k % 2 : 2] }));
  const { before, after, ids } = playChallenge(levels, (k) => plan[k]);
  ids.forEach((id, k) => {
    const want = plan[k].mode === 'right' ? pts[plan[k].tier] : 0;
    ok(after[id] - before[id] === want, `player ${k} ${plan[k].tier}/${plan[k].mode}: +${want}, got ${after[id] - before[id]}`);
    ok(after[id] >= before[id], 'no deductions');
  });
}
// A super win counts towards the Summit badge; a timeout gives nothing.
playChallenge([3, 1], () => ({ tier: 'super', mode: 'right' }));
ok(run(`S.game.stats.p0.topTier`) === 1, 'super win recorded');
// Ties: two equal winners, both at 30.
const tie = playChallenge([2, 2], () => ({ tier: 'super', mode: 'right' }));
ok(tie.after.p0 === tie.after.p1, 'tied players stay tied');

// Exhausted categories: if no single category can serve the roster, fall back to mixed with an honest label.
setup([1, 2, 3]);
run(`const realPick = makePicker; makePicker = (a) => { const p = realPick(a); const pick = p.pick; p.pick = (t, l, o = {}) => (o.cat ? null : pick(t, l, o)); return p; };
  startGame(QUICK_GAME); makePicker = realPick;`);
ok(run(`S.game.rounds.at(-1).cat`) === 'mixed' && run(`S.game.rounds.at(-1).turns.length`) === 3, 'mixed fallback serves everyone');
run(`S.game.r = S.game.rounds.length - 1;`);
ok(/أقسام متنوّعة/.test(run(`VIEWS.roundIntro()`)), 'mixed label shown');

// Full game finishes with the challenge last and no wager anywhere.
setup([1, 3]);
run(`startGame(null)`);
ok(run(`S.game.rounds.at(-1).type`) === 'challenge', 'full game ends with the Final Challenge');
ok(!run(`S.game.rounds.some((r) => r.type === 'wager')`), 'no wager round');

// Mystery stars: ties, no usable lifeline, rapid touches, rerender, skip.
setup([1, 2, 3]);
run(`startGame(null); S.game.r = 0; S.game.scores = { p0: 5, p1: 5, p2: 40 };`);
const seen = new Set();
for (let i = 0; i < 60; i++) { run(`openStars()`); seen.add(run(`S.game.stars.pid`)); }
ok(seen.has('p0') && seen.has('p1') && !seen.has('p2'), 'fair pick among tied last place only');
run(`S.game.r = S.game.rounds.length - 2;`); // only the finale is left, so a refill has no value
for (let i = 0; i < 40; i++) { run(`openStars()`); ok(!run(`S.game.stars.prizes.some((p) => p.id === 'refill')`), 'no useless refill before the finale'); }
run(`S.game.r = 0; S.game.jokers.p0 = { fifty: true, double: true }; S.game.scores = { p0: 0, p1: 9, p2: 9 };`);
for (let i = 0; i < 40; i++) { run(`openStars()`); ok(!run(`S.game.stars.prizes.some((p) => p.id === 'refill')`), 'no refill when nothing is spent'); }
for (let i = 0; i < 40; i++) {
  run(`S.game.scores = { p0: 0, p1: 9, p2: 9 }; openStars();`);
  const prizes = run(`JSON.stringify(S.game.stars.prizes)`);
  run(`render(); VIEWS.stars();`);
  ok(run(`JSON.stringify(S.game.stars.prizes)`) === prizes, 'prizes fixed before input');
  const total = () => run(`Object.values(S.game.scores).reduce((a, b) => a + b, 0)`);
  const t0 = total();
  run(`ACTIONS.pickStar({ value: '1' }); ACTIONS.pickStar({ value: '0' }); ACTIONS.pickStar({ value: '2' });`);
  const prize = JSON.parse(prizes)[1];
  const want = prize.id === 'everyone' ? 15 : prize.points || 0;
  ok(total() - t0 === want && run(`S.game.stars.picked`) === 1, `exactly one prize (${prize.id})`);
  const html = run(`VIEWS.stars()`);
  ok(html.includes('role="status"') && html.includes('P0') || prize.id === 'everyone', 'result names the beneficiary');
}
run(`S.game.scores = { p0: 0, p1: 9, p2: 9 }; openStars(); ACTIONS.nextRound();`);
ok(JSON.stringify(run(`S.game.scores`)) === '{"p0":0,"p1":9,"p2":9}', 'skip changes no scores');
run(`S.settings.uiLang = 'en'; S.game.r = 0; openStars();`);
ok(/Star 1[\s\S]*Star 2[\s\S]*Star 3/.test(run(`VIEWS.stars()`)), 'English star labels');
run(`S.settings.uiLang = 'ar';`);
ok(/نجمة ١[\s\S]*نجمة ٢[\s\S]*نجمة ٣/.test(run(`VIEWS.stars()`)), 'Arabic star labels');
ok(/openStars/.test(run(`VIEWS.roundEnd()`)) && !/openStars/.test(run(`S.settings.surprises = false; VIEWS.roundEnd()`)), 'surprises off hides the stars');

// Settings migration on load and import: wager becomes challenge, disabled rounds stay off.
const m = (o) => run(`migrateSettings(${JSON.stringify(o)})`);
ok(JSON.stringify(m({ v: 2, rounds: ['mcq', 'board', 'wager'] }).rounds) === '["mcq","board","challenge"]', 'wager → challenge');
ok(JSON.stringify(m({ v: 2, rounds: ['mcq', 'tf'] }).rounds) === '["mcq","tf"]', 'disabled challenge stays off');
ok(JSON.stringify(m({ rounds: ['mcq', 'wager'] }).rounds) === '["mcq","order","lightning","buzz","challenge"]', 'v1 still gains v2 rounds');
ok(m({}).v === 3 && m({ v: 2, rounds: ['wager'] }).v === 3, 'version bumped');

// Ranks: eight boundaries, old histories keep their progress, legacy All in still counts.
const ranks = run(`Badges.RANKS.map((r) => [r.id, r.at])`);
ok(ranks.map((r) => r[1]).join() === '0,150,400,800,1500,2500,4000,6500', 'thresholds unchanged');
for (const [id, at] of ranks) {
  ok(run(`Badges.rankFor(${at}).id`) === id, `at ${at} → ${id}`);
  if (at) ok(run(`Badges.rankFor(${at - 1}).id`) !== id, `below ${at} is lower`);
}
const names = { ar: 'بذرة,برعم,طالب علم,مستكشف,باحث,نجم,نجم ساطع,نجم المعرفة', en: 'Seed,Sprout,Learner,Explorer,Researcher,Star,Shining Star,Knowledge Star' };
for (const lang of ['ar', 'en']) ok(ranks.map(([id]) => run(`tr('${lang}', 'rank_${id}')`)).join() === names[lang], `${lang} rank names`);
const legacy = [{ id: 'g1', date: '2026-01-01', winners: ['A'], players: [{ name: 'A', score: 820, correct: 9, answered: 10, stats: { allIn: 1, bestStreak: 4 } }] }];
const fp = run(`Badges.forPlayer('A', ${JSON.stringify(legacy)})`);
ok(fp.totals.points === 820 && fp.rank.id === 'seeker', 'old history keeps its points and rank');
ok(fp.badges.some((b) => b.id === 'summit'), 'legacy All in credit kept as Summit');

console.log(`✓ ${checks} rule checks passed`);
process.exit(0);
