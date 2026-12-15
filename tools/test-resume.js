// Pause/resume checks: refresh restores every round type, timers, rewards; finish, corruption, isolation, denied storage.
// Run: node tools/test-resume.js. Each "page load" is a fresh sandbox over the same in-memory localStorage.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const root = path.join(__dirname, '..');
const scripts = fs.readFileSync(path.join(root, 'index.html'), 'utf8').match(/js\/[\w-]+\.js/g);
const sources = scripts.map((s) => [s, fs.readFileSync(path.join(root, s), 'utf8')]);
const mem = {};
let deny = false;

function load() {
  const el = () => ({ getContext: () => new Proxy({}, { get: () => () => {} }), innerHTML: '', textContent: '', style: {}, dataset: {}, contains: () => false, classList: { add() {}, remove() {}, toggle() {} }, querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, setAttribute() {} });
  const doc = { getElementById: el, querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, createElement: el, documentElement: el(), body: el() };
  const ctx = vm.createContext({
    console, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, Promise, Date, Math, JSON,
    document: doc, window: {}, navigator: {}, location: { search: '', hash: '', pathname: '/' }, history: { replaceState() {} },
    localStorage: {
      getItem: (k) => { if (deny) throw new Error('denied'); return mem[k] ?? null; },
      setItem: (k, v) => { if (deny) throw new Error('denied'); mem[k] = String(v); },
      removeItem: (k) => { delete mem[k]; },
    },
    fetch: async () => { throw new Error('offline in tests'); }, confirm: () => true, TextEncoder, crypto: require('crypto').webcrypto,
  });
  ctx.window = ctx; ctx.addEventListener = () => {}; ctx.matchMedia = () => ({ matches: false, addEventListener() {} });
  for (const [s, src] of sources) vm.runInContext(src, ctx, { filename: s });
  const run = (code) => vm.runInContext(code, ctx);
  // go() stands in for render(): record the screen and checkpoint, as render() does in the app.
  run(`go = (s) => { stopTimer(); S.screen = s; checkpoint(); }; render = () => checkpoint(); Sound.setEnabled(false);
    FX.vibrate = () => {}; FX.burstFrom = () => {}; after = () => {}; readQuestion = () => {}; setInterval = () => 0;
    S.history = []; S.settings = { ...DEFAULT_SETTINGS, timer: true };
    S.players = [1, 2, 3].map((level, i) => ({ id: 'p' + i, name: 'P' + i, avatar: '🦁', level, lang: 'ar' }));`);
  return run;
}

let checks = 0;
const ok = (cond, msg) => { assert.ok(cond, msg); checks++; };
// Buzz head-start clock (turn.start) is deliberately restarted on resume, so it is left out.
const state = (run) => run(`JSON.stringify({ g: { ...S.game, picker: undefined }, used: [...S.game.picker.used].sort(), screen: S.screen }, (k, v) => (['start', 'startedAt'].includes(k) ? undefined : v))`);

// Refresh = new page load + resume. Returns the new page.
function refresh() {
  const run = load();
  ok(run(`resumeBanner()`).includes('resumeGame'), 'home offers resume after refresh');
  run(`resumeGame()`);
  return run;
}

// 1. Every round type of a full game survives a refresh mid-turn, with question, order, points and reserved ids intact.
let run = load();
run(`S.settings.rounds = ['mcq', 'tf', 'who', 'order', 'lightning', 'buzz', 'board', 'challenge']; startGame(null)`);
const types = run(`S.game.rounds.map((r) => r.type)`);
ok(types.length >= 6, `full game has many round types (${types})`);
for (let r = 0; r < types.length; r++) {
  run(`S.game.r = ${r}; S.game.t = 0; award('p0', 7);`);
  const type = types[r];
  if (type === 'lightning') run(`startLightning(); lightningAnswer('true')`);
  else if (type === 'buzz') run(`startBuzz()`);
  else if (type === 'board') run(`go('board')`);
  else {
    if (type === 'challenge') run(`curTurn().tier = 'up'`);
    run(`beginQuestion()`);
    if (type === 'order') run(`curTurn().picked = [curTurn().order[0]]; render()`); // partially answered
  }
  const before = state(run);
  run = refresh();
  ok(state(run) === before, `round ${type} restores identically`);
}

// 2. A countdown resumes with the time that was left, not a fresh one.
run(`S.game.r = 0; S.game.t = 0; curTurn().locked = false; beginQuestion(); timer.end = Date.now() + 9000; timer.total = 35000; pauseGame()`);
ok(run(`S.screen`) === 'pause', 'pause screen shows');
ok(run(`timer`) === null, 'pause stops the countdown');
run = refresh();
const left = run(`timer.end - Date.now()`);
ok(left > 8000 && left <= 9000 && run(`timer.total`) === 35000, `countdown resumes with ~9s left (${left})`);

// 3. Paused during the answer reveal: resumes to where the reveal was heading; points counted once.
run(`answer(curTurn().order.find((i) => i !== byId[curTurn().qid].answer))`);
const scores = run(`JSON.stringify(S.game.scores)`);
run = refresh();
ok(['stealOffer', 'feedback'].includes(run(`S.screen`)), 'locked question moves on after resume');
ok(run(`JSON.stringify(S.game.scores)`) === scores, 'no points added or lost by resume');

// 4. A reward: mystery stars keep their fixed prizes.
run(`openStars()`);
const prizes = run(`JSON.stringify(S.game.stars)`);
run = refresh();
ok(run(`S.screen`) === 'stars' && run(`JSON.stringify(S.game.stars)`) === prizes, 'star prizes unchanged');

// 5. Double resume, then finishing (offline): exactly one history record, snapshot gone.
run(`resumeGame(); resumeGame(); go('final')`);
ok(!mem['imanstars.game'], 'final clears the snapshot');
run(`saveFinishedGame()`);
run(`saveFinishedGame()`);
ok(JSON.parse(mem['imanstars.history']).length === 1, 'one completed record');
ok(load()(`resumeBanner()`) === '', 'nothing to resume after finishing');

// 6. Car mode restores the current card.
run = load();
run(`startCar(); S.game.car.cur.got = ['p1']; render()`);
const car = state(run);
run = refresh();
ok(state(run) === car && run(`S.screen`) === 'car', 'car mode restores');

// Untimed Lightning must still be playable after refresh.
run(`S.settings.pace = 'relaxed'; startGame({rounds:['lightning']}); startLightning(); lightningAnswer('true'); pauseGame()`);
run = refresh();
ok(run(`S.screen === 'lightning' && !curTurn().done && curTurn().log.length === 1 && timer === null`), 'resume relaxed lightning');
run(`S.game.t = curRound().turns.length; go('roundEnd')`);
run = refresh();
ok(run(`S.screen === 'roundEnd'`), 'round end restores even after the last turn');
run(`S.players[0].name = 'Different'`);
ok(!run('readSnapshot()'), 'changed roster cannot be replaced by a saved game');
run(`S.players[0].name = 'P0'; S.settings.pace = 'standard'; startGame(QUICK_GAME); beginQuestion(); timer.end = 0; pauseGame()`);
run = refresh();
ok(run('curTurn().result.timeout'), 'expired clock fires once on resume');
run(`startCar()`);

// 7. Corrupted or stale snapshots are ignored, never crash.
for (const bad of ['{nope', JSON.stringify({ v: 99 }), JSON.stringify({ ...JSON.parse(mem['imanstars.game']), used: ['no-such-q'] })]) {
  mem['imanstars.game'] = bad;
  ok(!load()(`resumeBanner()`).includes('resumeGame'), `corrupt snapshot ignored: ${bad.slice(0, 20)}`);
}


// 8. Private practice is never snapshotted.
delete mem['imanstars.game'];
run = load();
run(`S.game = { mode: 'practice', picker: { used: new Set() } }; S.screen = 'question'; checkpoint()`);
ok(!mem['imanstars.game'], 'private practice not snapshotted');

// 9. Isolation: a household game is invisible to guests and dropped when switching family; quit removes it.
run(`startCar()`);
ok(!!mem['imanstars.game'], 'household snapshot saved');
run(`Storage.startGuest()`);
ok(run(`resumeBanner()`) === '', 'guest does not see household game');
run(`Storage.endGuest(); Storage.useFamily({ code: 'another-family-code' })`);
ok(!mem['imanstars.game'], 'switching family drops the snapshot');
run(`startCar(); ACTIONS.quit()`);
ok(!mem['imanstars.game'], 'quit removes the snapshot');

// 10. Denied storage: playing and pausing still work.
deny = true;
run = load();
run(`startCar(); pauseGame()`);
ok(run(`S.screen`) === 'pause' && run(`resumeBanner()`).includes('resumeGame'), 'denied storage: resume while tab is open');
run(`resumeGame()`);
ok(run('S.screen') === 'car', 'in-memory resume works');
ok(load()('resumeBanner()') === '', 'denied storage: snapshot does not cross page loads');
deny = false;

console.log(`✓ ${checks} resume checks passed`);
