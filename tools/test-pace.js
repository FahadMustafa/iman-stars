// Pace checks (relaxed, standard, fast): migration, durations per level and kind, speech-gated beginner clock. Run: node tools/test-pace.js
// Loads the browser scripts into a sandbox with a stub DOM and in-memory storage; touches no saved data.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const root = path.join(__dirname, '..');
const el = () => ({ getContext: () => new Proxy({}, { get: () => () => {} }), innerHTML: '', dataset: {}, textContent: '', style: {}, classList: { add() {}, remove() {}, toggle() {} }, querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, setAttribute() {} });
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
  timers = []; startTimer = (s, f) => timers.push(s); stopTimer = () => {}; after = () => {};`);



let checks = 0;
const ok = (cond, msg) => { assert.ok(cond, msg); checks++; };
const play = (pace, levels) => run(`S.history = []; S.settings = { ...DEFAULT_SETTINGS, pace: '${pace}', readAloud: false };
  S.players = ${JSON.stringify(levels)}.map((level, i) => ({ id: 'p' + i, name: 'P' + i, avatar: '🦁', level, lang: 'en' }));
  startGame({ rounds: ['mcq', 'who', 'order', 'lightning', 'buzz', 'challenge'], perRound: 1 });`);
const toRound = (type) => run(`S.game.r = S.game.rounds.findIndex((r) => r.type === '${type}'); S.game.t = 0; timers = [];`);

// Migration of old saves and backups.
const m = (x) => run(`migrateSettings(${JSON.stringify(x)})`);
ok(m({ timer: false }).pace === 'relaxed' && !('timer' in m({ timer: false })), 'timer off becomes relaxed');
ok(m({ timer: true }).pace === 'standard' && m({}).pace === 'standard', 'timer on or missing becomes standard');
ok(m({ pace: 'fast', timer: false }).pace === 'fast' && m(m({ pace: 'fast' })).pace === 'fast', 'saved pace kept and stable on replay');
ok(m({ pace: 'warp' }).pace === 'standard', 'unknown pace falls back to standard');

for (const pace of ['standard', 'fast', 'relaxed']) {
  for (const level of [1, 2, 3]) {
    play(pace, [level, level]);
    for (const type of ['mcq', 'who', 'order', 'challenge']) {
      toRound(type);
      if (type === 'challenge') run(`curTurn().tier = 'my'`);
      run(`beginQuestion()`);
      const want = pace === 'relaxed' ? [] : [Math.ceil(([35, 25, 20][level - 1] + (type === 'who' || type === 'order' ? 15 : 0)) * (pace === 'fast' ? 0.75 : 1))];
      ok(JSON.stringify(run('timers')) === JSON.stringify(want), `${pace} L${level} ${type} clock ${want}`);
    }
    toRound('lightning'); run(`startLightning()`);
    const lt = run('timers');
    ok(pace === 'relaxed' ? lt.length === 0 : lt[0] === Math.ceil([45, 40, 35][level - 1] * (pace === 'fast' ? 0.75 : 1)), `${pace} L${level} lightning clock`);
    if (pace === 'relaxed') {
      for (let i = 0; i < 6; i++) run(`lightningAnswer('true')`);
      ok(run('curTurn().done') && run('curTurn().log.length') === 5, 'relaxed lightning ends after 5 untimed statements');
    }
  }
  play(pace, [1, 3]);
  toRound('buzz'); run(`startBuzz()`);
  ok(JSON.stringify(run('BUZZ.lockMs')) === '{"1":0,"2":1500,"3":3000}', 'head starts unchanged');
  ok(pace === 'relaxed' ? run('timers').length === 0 : run('timers')[0] === (pace === 'fast' ? 19 : 25), `${pace} buzz wait clock`);
  if (pace === 'relaxed') {
    ok(String(run('VIEWS.buzz()')).includes('buzzSkip'), 'relaxed buzz offers nobody-knows');
    run(`ACTIONS.buzzSkip()`);
    ok(run('curTurn().result.none'), 'nobody-knows reveals the answer');
  }
}

// Changing pace mid-game leaves the active game alone.
play('standard', [2]); toRound('mcq'); run(`S.settings.pace = 'relaxed'; beginQuestion()`);
ok(run('timers')[0] === 25, 'active game keeps its pace');

// Beginner clock waits for speech; starts on end, error or no voice.
run(`utter = null; SpeechSynthesisUtterance = function () { utter = this; };
  speechSynthesis = { cancel() { utter?.onerror?.(); }, speak() {} }; voices = [{ lang: 'en-GB' }];`);
play('standard', [1]);
run(`S.settings.readAloud = true; go = (s) => { S.screen = s; if (s === 'question') afterQuestionRender(); };`);
toRound('mcq'); run(`beginQuestion()`);
ok(run('timers').length === 0, 'no clock while the question is read');
run(`utter.onend()`); ok(run('timers')[0] === 35, 'clock starts when speech ends');
run(`utter.onerror()`); ok(run('timers').length === 1, 'speech end only starts one clock');
toRound('who'); run(`beginQuestion(); utter.onerror()`);
ok(JSON.stringify(run('timers')) === '[50]', 'speech failure starts the clock');
toRound('order'); run(`voices = []; beginQuestion()`);
ok(JSON.stringify(run('timers')) === '[50]', 'no voice: clock starts at once');
run(`voices = [{ lang: 'en-GB' }]; S.game.t = 0; curTurn().spoken = false; curTurn().locked = false; timers = []; beginQuestion(); answer(null)`);
ok(run('timers').length === 0, 'cancelled speech after answering starts no clock');

// Visible labels match the clock.
play('fast', [1, 3]); toRound('lightning');
ok(String(run('VIEWS.roundIntro()')).includes('⭐ 34 ث · ⭐⭐ 30 ث · ⭐⭐⭐ 27 ث'), 'fast lightning rule shows real seconds');
ok(String(run('VIEWS.settings()')).includes('data-value="fast"'), 'settings offer the three paces');
play('relaxed', [1]); toRound('lightning');
ok(String(run('VIEWS.pass()')).includes('بلا مؤقت'), 'relaxed lightning turn label says untimed');

console.log(`test-pace: ${checks} checks passed`);
