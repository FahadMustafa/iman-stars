// Stored family data, imports and cast snapshots never become markup: every screen is rendered with hostile values
// in a sandbox (phone app and TV stage) and must not contain the raw payload. Run: node tools/test-escape.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const root = path.join(__dirname, '..');
const X = '"><img src=x onerror=alert(1)>';
const RAW = '<img src=x';
let checks = 0;
const clean = (html, what) => { assert.ok(!String(html).includes(RAW), `${what} renders the payload as markup`); checks++; };

function sandbox(page, extra = {}) {
  const el = () => {
    const attrs = {};
    return { getContext: () => new Proxy({}, { get: () => () => {} }), innerHTML: '', textContent: '', style: {}, dataset: {}, attrs,
      contains: () => false, classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, querySelector: () => null,
      querySelectorAll: () => [], addEventListener() {}, setAttribute: (k, v) => { attrs[k] = v; }, getAttribute: (k) => attrs[k], focus() {} };
  };
  const els = {};
  const doc = { getElementById: (id) => (els[id] ||= el()), querySelector: () => null, querySelectorAll: () => [], addEventListener() {},
    createElement: el, documentElement: el(), body: el(), visibilityState: 'visible' };
  const mem = {};
  const store = { getItem: (k) => mem[k] ?? null, setItem: (k, v) => { mem[k] = String(v); }, removeItem: (k) => { delete mem[k]; } };
  const ctx = vm.createContext({
    console, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, Promise, Date, Math, JSON,
    document: doc, navigator: {}, location: { search: '', hash: '', pathname: '/', protocol: 'http:', host: 'x.test', origin: 'http://x.test' },
    history: { replaceState() {} }, localStorage: store, sessionStorage: store, performance: { now: () => 0 },
    requestAnimationFrame: () => 0, fetch: async () => { throw new Error('offline in tests'); }, confirm: () => true,
    TextEncoder, crypto: require('crypto').webcrypto, Uint8Array, ...extra,
  });
  ctx.window = ctx; ctx.addEventListener = () => {}; ctx.matchMedia = () => ({ matches: false, addEventListener() {} });
  const scripts = fs.readFileSync(path.join(root, page), 'utf8').match(/js\/[\w-]+\.js/g);
  for (const s of scripts) vm.runInContext(fs.readFileSync(path.join(root, s), 'utf8'), ctx, { filename: s });
  return { run: (code) => vm.runInContext(code, ctx), ctx, els, doc };
}

// ---------- phone app ----------
{
  const { run, ctx } = sandbox('index.html');
  ctx.X = X;
  run(`go = (s) => { S.screen = s; }; render = () => {}; Sound.setEnabled(false); FX.vibrate = () => {}; FX.burstFrom = () => {};
    startTimer = () => {}; stopTimer = () => {}; after = () => {}; readQuestion = () => {};`);

  // Unknown translation keys come back as text.
  assert.equal(run(`t('level' + X)`), run(`esc('level' + X)`)); checks++;
  assert.equal(run(`tr('en', 'title')`), 'Iman Stars'); checks++;
  assert.deepEqual([run(`num('7')`), run(`num(X)`), run(`num(undefined)`), run(`num(12.5)`)], [7, 0, 0, 12.5]); checks++;

  // Settings of the wrong type fall back to defaults; good ones survive.
  const s = JSON.parse(run(`JSON.stringify({ ...DEFAULT_SETTINGS, ...migrateSettings({ v: 3, sound: X, uiLang: X, pace: X, mode: X, perRound: X,
    vibrate: false, readAloud: 'yes', rounds: [X, 'mcq', 'buzz'], verifiedOnly: true }) })`));
  assert.deepEqual([s.sound, s.uiLang, s.pace, s.mode, s.perRound, s.vibrate, s.readAloud, s.verifiedOnly], [true, 'ar', 'standard', undefined, 2, false, true, true]);
  assert.deepEqual(s.rounds, ['mcq', 'buzz']); checks++;
  assert.deepEqual(JSON.parse(run(`JSON.stringify(migrateSettings(X))`)), { pace: 'standard', v: 3 }); checks++;
  assert.equal(run(`migrateSettings({ timer: false }).pace`), 'relaxed'); checks++;

  // Hostile saved profiles, history and review marks, loaded the way a sync, join or import loads them.
  ctx.bad = {
    profiles: { players: [{ id: X, name: X, avatar: X, level: X, lang: X, colour: X, practised: X }, { id: 'p2', name: 'Sara', avatar: '🐪', level: 9, lang: 'en' }, null, 7],
      settings: { sound: X, uiLang: X, mode: X, pace: X } },
    history: [{ id: 'g1', date: X, mode: X, winners: X, qids: X, players: [{ name: X, score: X, correct: X, answered: X, avatar: X, colour: 'constructor',
      level: X, stats: { steals: X, bestStreak: X, cats: { quran: [X, X], [X]: 5 } } }] }, 'junk', null, { players: X, mode: 'quick' }],
    review: { flags: { '1-01': { reasons: [X, 'wrong'], note: X, by: X, at: X }, '1-02': X }, levels: { '1-01': X, '1-03': 2 }, verified: X, retired: [X] },
  };
  run(`applyData(bad.profiles, bad.history, bad.review, 'ar'); applyLevelOverrides();`);
  assert.equal(run(`S.players.length`), 2); checks++;
  assert.deepEqual(JSON.parse(run(`JSON.stringify(S.players.map((p) => [p.level, p.lang, AVATARS.includes(p.avatar)]))`)), [[1, 'ar', true], [1, 'en', true]]); checks++;
  assert.equal(run(`S.history.length`), 2); checks++;
  assert.deepEqual(JSON.parse(run(`JSON.stringify(S.history[0].players[0].stats)`)), { steals: 0, bestStreak: 0, cats: { quran: [0, 0] } }); checks++;
  assert.deepEqual(JSON.parse(run(`JSON.stringify(S.review.flags['1-01'].reasons)`)), ['wrong']); checks++;
  assert.deepEqual(JSON.parse(run(`JSON.stringify(S.review.levels)`)), { '1-03': 2 }); checks++;

  run(`S.cfg = { multiFamily: true }; S.profileName = X; S.reviewFilter.status = 'flagged';
    S.onboard = { ...S.onboard, name: X, code: X, joinCode: X, error: X, carry: { game: { players: [{ name: X, score: X }] } } };`);
  for (const view of ['welcome', 'home', 'modes', 'players', 'settings', 'leaderboard', 'profile', 'review', 'constellation', 'about',
    'familyChoice', 'familyNew', 'familyJoin', 'study', 'carSetup']) clean(run(`VIEWS.${view}()`), view);
  clean(run(`codeCheck(X)`), 'code check');

  // Values a resumed snapshot or a bug could put in game state.
  run(`S.players = cleanPlayers(bad.profiles.players); startGame(QUICK_GAME);
    const g = S.game, turn = curTurn(); g.shown[S.players[0].id] = X; g.streak[S.players[0].id] = X;`);
  clean(run(`VIEWS.pass()`), 'pass');
  run(`Object.assign(curTurn(), { order: [0, 1, 2, 3], eliminated: [], tier: X })`);
  clean(run(`VIEWS.question()`), 'question');
  run(`curTurn().result = { correct: true }; curTurn().earned = { points: X, bonus: X };`);
  clean(run(`VIEWS.feedback()`), 'feedback');
  run(`curTurn().result = { correct: false }; curTurn().earned = { partial: true, points: X };`);
  clean(run(`VIEWS.feedback()`), 'partial feedback');
  run(`Object.assign(curTurn(), { flash: X, right: X, wrong: X, run: X, points: X, log: { length: X } }); curTurn().qid = QUESTIONS.find((q) => q.type === 'tf').id;`);
  clean(run(`VIEWS.lightning()`), 'lightning');
  clean(run(`VIEWS.lightningEnd()`), 'lightning end');
  run(`S.game.scores[S.players[0].id] = X;`);
  clean(run(`VIEWS.roundEnd()`), 'round end');
  clean(run(`VIEWS.final()`), 'final');
  clean(run(`VIEWS.unlocks([{ player: S.players[0], badges: [], rankUp: null }])`), 'unlocks');
  // Car and learning cards from a paused-game snapshot.
  for (const mode of ['car', 'learn']) {
    run(`S.game = { mode: '${mode}', lang: 'ar', shown: {}, streak: {}, car: { asked: { length: X }, queue: { length: X },
      cur: { qid: QUESTIONS.find((q) => q.type === 'mcq').id, cluesShown: 1, order: [0, 1, 2, 3], got: [] } } };`);
    clean(run(`VIEWS.car()`), `${mode} card`);
  }
  clean(run(`icon(X) + subjectIcon(X) + badgeIcon({ id: X }) + roundIcon(X) + portrait({ avatar: X, colour: X })`), 'icons');
}

// ---------- TV stage ----------
{
  class WebSocket { constructor() { this.readyState = 0; } send() {} close() {} }
  const { run, ctx, els, doc } = sandbox('tv.html', { WebSocket });
  ctx.X = X;
  const qid = run(`QUESTIONS.find((q) => q.type === 'mcq').id`);
  const tf = run(`QUESTIONS.find((q) => q.type === 'tf').id`);
  const show = (screen, game) => {
    ctx.msg = { type: 'state', seq: checks, screen, uiLang: X, players: [{ id: 'a', name: X, level: X, lang: X, colour: X, avatar: X }, { id: 'b', name: 'B', colour: 1 }], game };
    run(`TV.handle({ type: 'welcome', paired: true }); TV.handle(msg)`);
    assert.equal(doc.body.attrs['data-tv'], screen, `TV shows ${screen} rather than a fallback`);
    clean(els.app.innerHTML, `TV ${screen}`);
  };
  const base = { scores: { a: X, b: 3 }, streak: { a: X }, r: 0, t: 0, totalRounds: X, pace: X,
    round: { type: X, cat: X, totalTurns: X, board: { cols: [{ cat: X, tiles: [{ qid, level: X }, {}, {}] }] } } };
  show('roundIntro', base);
  show('pass', { ...base, turn: { pid: 'a', double: true } });
  show('board', { ...base, turn: { pid: 'a' } });
  show('question', { ...base, turn: { pid: 'a', qid, tier: X } });
  show('feedback', { ...base, turn: { pid: 'a', qid, result: { correct: true }, earned: { points: X, bonus: X } } });
  show('lightning', { ...base, turn: { pid: 'a', qid: tf, flash: X, run: X, log: { length: X } } });
  show('lightningEnd', { ...base, turn: { pid: 'a', log: { length: X, slice: X } } });
  show('roundEnd', { ...base, roundEnd: { ranked: [{ id: 'a', name: X, score: X, colour: X }] } });
  show('stars', { ...base, stars: { pid: 'a', picked: 0, prizes: [{ id: X }] } });
  show('final', { ...base, final: { ranked: [null, { id: 'a', name: X, score: X, rank: X }], unlocked: [{ player: { name: X, colour: X }, badges: [{ id: X }, { cat: X }], rankUp: { id: X, icon: X } }] } });
  show('car', { ...base, mode: 'car', car: { n: X, cur: { qid, revealed: true, got: ['a'] } } });
}

console.log(`test-escape: ${checks} checks passed`);
