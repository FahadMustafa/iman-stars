// Language parity, smart UI/player language sync, and per-card localization checks (phone app and TV stage).
// Run: node tools/test-i18n.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert/strict');

const root = path.join(__dirname, '..');
let checks = 0;
const ok = (cond, msg) => { assert.ok(cond, msg); checks++; };
const eq = (a, b, msg) => { assert.equal(a, b, msg); checks++; };
const deep = (a, b, msg) => { assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg); checks++; };

function sandbox(page, extra = {}) {
  const el = () => {
    const attrs = {};
    return {
      getContext: () => new Proxy({}, { get: () => () => {} }), innerHTML: '', textContent: '', style: {}, dataset: {}, attrs,
      contains: () => false, classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, querySelector: () => null,
      querySelectorAll: () => [], addEventListener() {}, setAttribute: (k, v) => { attrs[k] = v; }, getAttribute: (k) => attrs[k], focus() {},
    };
  };
  const els = {};
  const doc = {
    getElementById: (id) => (els[id] ||= el()), querySelector: () => null, querySelectorAll: () => [], addEventListener() {},
    createElement: el, documentElement: el(), body: el(), visibilityState: 'visible',
  };
  const mem = {};
  const store = { getItem: (k) => mem[k] ?? null, setItem: (k, v) => { mem[k] = String(v); }, removeItem: (k) => { delete mem[k]; } };
  const ctx = vm.createContext({
    console, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, Promise, Date, Math, JSON,
    document: doc, navigator: {}, location: { search: '', hash: '', pathname: '/', protocol: 'http:', host: 'x.test', origin: 'http://x.test' },
    history: { replaceState() {} }, localStorage: store, sessionStorage: store, performance: { now: () => 0 },
    requestAnimationFrame: () => 0, fetch: async () => { throw new Error('offline in tests'); }, confirm: () => true,
    TextEncoder, crypto: require('crypto').webcrypto, Uint8Array, ...extra,
  });
  ctx.window = ctx; ctx.addEventListener = () => {}; ctx.scrollTo = () => {}; ctx.matchMedia = () => ({ matches: false, addEventListener() {} });
  const scripts = fs.readFileSync(path.join(root, page), 'utf8').match(/js\/[\w-]+\.js/g);
  for (const s of scripts) vm.runInContext(fs.readFileSync(path.join(root, s), 'utf8'), ctx, { filename: s });
  return { run: (code) => vm.runInContext(code, ctx), ctx, els, doc };
}

// 1. Dictionary parity & placeholder parity (phone + TV)
{
  const { run } = sandbox('index.html');
  const arKeys = run(`Object.keys(I18N.ar).sort()`);
  const enKeys = run(`Object.keys(I18N.en).sort()`);
  deep(arKeys, enKeys, 'I18N.ar and I18N.en must have identical keys');
  for (const k of arKeys) {
    const ar = run(`I18N.ar[${JSON.stringify(k)}]`);
    const en = run(`I18N.en[${JSON.stringify(k)}]`);
    const pAr = [...ar.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
    const pEn = [...en.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
    assert.equal(pAr, pEn, `placeholder mismatch on ${k}: ar=${pAr} en=${pEn}`);
    assert.ok(!/[\u0600-\u06FF]/.test(en), `Arabic character in I18N.en.${k}`);
  }
  checks++;

  const tvSrc = fs.readFileSync(path.join(root, 'js/tv.js'), 'utf8');
  const textMatch = tvSrc.match(/const TEXT = (\{[\s\S]*?\n  \});/);
  const TEXT = vm.runInNewContext(`(${textMatch[1]})`);
  assert.deepEqual(Object.keys(TEXT.ar).sort(), Object.keys(TEXT.en).sort(), 'TV TEXT ar/en keys must match'); checks++;
}

// 2. Smart sync on UI language switch
{
  const { run } = sandbox('index.html');
  run(`go = (s) => { S.screen = s; }; render = () => {}; Sound.setEnabled(false); saveProfiles = () => {};`);

  // Uniform Arabic guest roster -> toggle to English brings players + default names along
  run(`S.settings.uiLang = 'ar'; S.players = guestPlayers('ar'); ACTIONS.toggleLang();`);
  eq(run(`S.settings.uiLang`), 'en');
  deep(run(`S.players.map((p) => [p.name, p.lang])`), [['Little Star', 'en'], ['Big Star', 'en']]);

  // Toggle back to Arabic restores Arabic default names + lang
  run(`ACTIONS.setSetting({ key: 'uiLang', value: 'ar' });`);
  eq(run(`S.settings.uiLang`), 'ar');
  deep(run(`S.players.map((p) => [p.name, p.lang])`), [['النجم الصغير', 'ar'], ['النجم الكبير', 'ar']]);

  // Default family players + added player + custom name: custom name preserved, defaults swapped, no duplicate collision
  run(`S.players = [...defaultPlayers('ar'), { id: 'p5', name: 'اللاعب 5', avatar: '🐢', level: 2, lang: 'ar' }, { id: 'p6', name: 'أحمد', avatar: '🐬', level: 2, lang: 'ar' }];`);
  run(`ACTIONS.toggleLang();`);
  deep(run(`S.players.map((p) => [p.name, p.lang])`), [
    ['Dad', 'en'], ['Mum', 'en'], ['Player 3', 'en'], ['Player 4', 'en'], ['Player 5', 'en'], ['أحمد', 'en'],
  ]);

  // Collision guard: if someone manually named a player 'Dad' in Arabic mode, don't duplicate when swapping 'بابا'
  run(`S.settings.uiLang = 'ar'; S.players = [{ id: 'a', name: 'بابا', avatar: '🦁', level: 3, lang: 'ar' }, { id: 'b', name: 'Dad', avatar: '🐪', level: 3, lang: 'ar' }];`);
  run(`ACTIONS.toggleLang();`);
  deep(run(`S.players.map((p) => [p.name, p.lang])`), [['بابا', 'en'], ['Dad', 'en']]);

  // Intentionally bilingual roster: toggling UI language must NOT touch player languages or names
  run(`S.settings.uiLang = 'ar'; S.players = [{ id: 'a', name: 'بابا', avatar: '🦁', level: 3, lang: 'ar' }, { id: 'b', name: 'Little Star', avatar: '🐪', level: 1, lang: 'en' }];`);
  run(`ACTIONS.toggleLang();`);
  eq(run(`S.settings.uiLang`), 'en');
  deep(run(`S.players.map((p) => [p.name, p.lang])`), [['بابا', 'ar'], ['Little Star', 'en']]);

  // Drifted state (UI en, all players ar): toggling to ar keeps ar, then toggling to en brings everyone to en
  run(`S.settings.uiLang = 'en'; S.players = [{ id: 'a', name: 'Ali', avatar: '🦁', level: 3, lang: 'ar' }, { id: 'b', name: 'Sara', avatar: '🐪', level: 1, lang: 'ar' }];`);
  run(`ACTIONS.toggleLang();`);
  deep(run(`S.players.map((p) => p.lang)`), ['ar', 'ar']);
  run(`ACTIONS.toggleLang();`);
  deep(run(`S.players.map((p) => p.lang)`), ['en', 'en']);
}

// 3. Per-card localization & punctuation on phone views
{
  const { run } = sandbox('index.html');
  run(`go = (s) => { S.screen = s; }; render = () => {}; Sound.setEnabled(false); FX.vibrate = () => {}; FX.burstFrom = () => {};
    startTimer = () => {}; stopTimer = () => {}; after = () => {}; readQuestion = () => {};`);

  // Bilingual family: UI English, player 1 Arabic, player 2 English
  run(`S.settings.uiLang = 'en';
    S.players = [{ id: 'a', name: 'أحمد', avatar: '🦁', level: 2, lang: 'ar' }, { id: 'b', name: 'Sara', avatar: '🐪', level: 2, lang: 'en' }];
    startGame({ rounds: ['mcq', 'buzz', 'lightning', 'challenge'], perRound: 1 });`);

  // Feedback for Arabic player (timeout): verdict AND answer box stay in Arabic, no mixed card; flag uses data-lang
  run(`curTurn().pid = 'a'; curTurn().result = { correct: false, timeout: true }; curTurn().earned = {};`);
  const fbAr = run(`VIEWS.feedback()`);
  ok(fbAr.includes('class="card center feedback" dir="rtl" lang="ar"'), 'feedback card carries active player dir/lang');
  ok(fbAr.includes(run(`I18N.ar.timeUp`)) && !fbAr.includes(run(`I18N.en.timeUp`)), 'feedback verdict matches player language');
  ok(fbAr.includes('data-lang="ar" class="flag-link'), 'flag button passes question lang via data-lang, not lang');
  ok(fbAr.includes(`${run(`I18N.en.next`)} ▶`), 'LTR next button uses ▶');

  // After a steal by English player 'b', feedback uses stealer's language ('en')
  run(`curTurn().steal = { pid: 'b', correct: true, value: 0 };`);
  const fbSteal = run(`VIEWS.feedback()`);
  ok(fbSteal.includes('class="card center feedback" dir="ltr" lang="en"'), 'steal feedback switches to stealer language');
  ok(fbSteal.includes('Opportunity taken'), 'steal verdict is in stealer language');
  ok(fbSteal.includes(run(`I18N.en.didYouKnow`)), 'steal explanation uses stealer language');

  // Buzz card: questionN inside Arabic card is in Arabic when all players are Arabic (even with English UI)
  run(`S.players = [{ id: 'a', name: 'Ali', avatar: '🦁', level: 2, lang: 'ar' }, { id: 'b', name: 'Sara', avatar: '🐪', level: 2, lang: 'ar' }];
    S.game.r = S.game.rounds.findIndex((r) => r.type === 'buzz'); S.game.t = 0; startBuzz();`);
  const buzzHtml = run(`VIEWS.buzz()`);
  ok(buzzHtml.includes('السؤال 1 من'), 'buzz questionN uses card main language');

  // Lightning end with 0 answers: noAnswers inside player-lang card matches player language
  run(`S.game.r = S.game.rounds.findIndex((r) => r.type === 'lightning'); S.game.t = 0; Object.assign(curTurn(), { pid: 'a', log: [], right: 0, wrong: 0, points: 0 });`);
  const boltEnd = run(`VIEWS.lightningEnd()`);
  ok(boltEnd.includes(run(`I18N.ar.noAnswers`)), 'lightningEnd noAnswers matches card language');

  // Final screen: Arabic UI uses ' و ' and RTL '◀' arrow; English UI uses ' & '
  run(`S.settings.uiLang = 'ar'; S.game.scores = { a: 20, b: 20 };`);
  const finalAr = run(`VIEWS.final()`);
  ok(finalAr.includes(' و ') && !finalAr.includes(' & '), 'Arabic shared winners use و');
  run(`S.settings.uiLang = 'en';`);
  const finalEn = run(`VIEWS.final()`);
  ok(finalEn.includes(' & '), 'English shared winners use &');

  // Learn mode card: nextClue flips when translateCard toggles S.game.lang, and label uses العربية
  run(`S.settings.uiLang = 'en';
    const whoId = QUESTIONS.find((q) => q.type === 'who').id;
    S.game = { mode: 'learn', lang: 'ar', shown: {}, streak: {}, car: { asked: [whoId], queue: [], outcomes: [], cur: { qid: whoId, cluesShown: 1, order: [0,1,2,3], revealed: false, got: [] } } };`);
  const learnAr = run(`VIEWS.car()`);
  ok(learnAr.includes(run(`I18N.ar.nextClue`)), 'Learn card nextClue uses card language (ar)');
  run(`S.game.lang = 'en';`);
  const learnEn = run(`VIEWS.car()`);
  ok(learnEn.includes(run(`I18N.en.nextClue`)), 'Learn card nextClue flips to card language (en)');
  ok(learnEn.includes('>العربية<'), 'Learn card toggle uses العربية');

  // RTL next arrow in Arabic UI
  run(`S.settings.uiLang = 'ar'; S.game.car.cur.revealed = true; S.game.mode = 'car';`);
  const carAr = run(`VIEWS.car()`);
  ok(carAr.includes(`${run(`I18N.ar.next`)} ◀`), 'Arabic next button uses ◀');

  // Speech synthesis uses English commas for English questions
  const q = run(`QUESTIONS.find((q) => q.type === 'tf')`);
  ok(!run(`questionSpeech(QUESTIONS.find((q) => q.type === 'tf'), 'en', { order: [0,1,2,3], eliminated: [] })`).includes('،'), 'English speech uses ASCII comma');
  ok(run(`questionSpeech(QUESTIONS.find((q) => q.type === 'tf'), 'ar', { order: [0,1,2,3], eliminated: [] })`).includes('،'), 'Arabic speech uses Arabic comma');

  // confirmNames uses English comma in English UI and Arabic comma in Arabic UI
  let lastConfirm = '';
  run(`confirm = (msg) => { globalThis.__c = msg; return true; };`);
  run(`S.settings.uiLang = 'en'; confirmNames({ game: { players: [{ name: 'Ali' }, { name: 'Sara' }] } }, { profiles: { players: [{ name: 'Ali' }, { name: 'Sara' }] }, history: [] });`);
  lastConfirm = run(`globalThis.__c`);
  ok(lastConfirm.includes('Ali, Sara') && !lastConfirm.includes('،'), 'confirmNames uses English comma in en');
  run(`S.settings.uiLang = 'ar'; confirmNames({ game: { players: [{ name: 'علي' }, { name: 'سارة' }] } }, { profiles: { players: [{ name: 'علي' }, { name: 'سارة' }] }, history: [] });`);
  lastConfirm = run(`globalThis.__c`);
  ok(lastConfirm.includes('علي، سارة'), 'confirmNames uses Arabic comma in ar');
}

// 4. TV stage localization
{
  class WebSocket { constructor() { this.readyState = 0; } send() {} close() {} }
  const { run, ctx, els } = sandbox('tv.html', { WebSocket });
  const mcqId = run(`QUESTIONS.find((q) => q.type === 'mcq').id`);
  const orderId = run(`QUESTIONS.find((q) => q.type === 'order').id`);
  let seq = 1;
  const show = (uiLang, players, screen, game) => {
    ctx.msg = { type: 'state', seq: seq++, screen, uiLang, players, game };
    run(`TV.handle({ type: 'welcome', paired: true }); TV.handle(msg);`);
    return els.app.innerHTML;
  };
  const base = { scores: { a: 10, b: 10 }, streak: {}, r: 0, t: 0, totalRounds: 4, pace: 'standard', round: { type: 'mcq', totalTurns: 2 } };

  // TV feedback: English UI + Arabic player -> verdict & answer both Arabic; steal by English player -> English
  const tvFbAr = show('en', [{ id: 'a', name: 'Ali', avatar: '🦁', level: 2, lang: 'ar', colour: 0 }, { id: 'b', name: 'Sara', avatar: '🐪', level: 2, lang: 'en', colour: 1 }],
    'feedback', { ...base, turn: { pid: 'a', qid: mcqId, result: { correct: false, timeout: true }, earned: {} } });
  ok(tvFbAr.includes('tv-verdict soft" dir="rtl" lang="ar"') && tvFbAr.includes('انتهى الوقت!'), 'TV feedback verdict matches player language');

  const tvFbSteal = show('ar', [{ id: 'a', name: 'Ali', avatar: '🦁', level: 2, lang: 'ar', colour: 0 }, { id: 'b', name: 'Sara', avatar: '🐪', level: 2, lang: 'en', colour: 1 }],
    'feedback', { ...base, turn: { pid: 'a', qid: mcqId, result: { correct: false }, steal: { pid: 'b', correct: true, value: 0 }, earned: {} } });
  ok(tvFbSteal.includes('tv-verdict good" dir="ltr" lang="en"') && tvFbSteal.includes('Opportunity taken'), 'TV steal feedback matches stealer language');

  // TV buzz: English UI + all Arabic players -> primary card is Arabic, no English duplicate, questionN in Arabic
  const tvBuzz = show('en', [{ id: 'a', name: 'Ali', avatar: '🦁', level: 2, lang: 'ar', colour: 0 }, { id: 'b', name: 'Sara', avatar: '🐪', level: 2, lang: 'ar', colour: 1 }],
    'buzz', { ...base, round: { type: 'buzz', totalTurns: 4 }, turn: { qid: mcqId, order: [0, 1, 2, 3], eliminated: [], out: [] } });
  ok(tvBuzz.includes('tv-buzz-card" dir="rtl" lang="ar"') && tvBuzz.includes('السؤال 1 من 4') && !tvBuzz.includes('tv-q-alt'), 'TV buzz matches phone langsInPlay');

  // TV car mode order answer in English uses ' → ', not ' ← '
  const tvCarEn = show('en', [{ id: 'a', name: 'Ali', avatar: '🦁', level: 2, lang: 'en', colour: 0 }],
    'car', { mode: 'car', scores: { a: 0 }, car: { n: 1, cur: { qid: orderId, order: [0, 1, 2, 3], revealed: true, got: [] } } });
  ok(tvCarEn.includes(' → ') && !tvCarEn.includes(' ← '), 'TV English order answer uses →');

  // TV final tied winners in Arabic use ' و '
  const tvFinalAr = show('ar', [{ id: 'a', name: 'علي', avatar: '🦁', level: 2, lang: 'ar', colour: 0 }, { id: 'b', name: 'سارة', avatar: '🐪', level: 2, lang: 'ar', colour: 1 }],
    'final', { ...base, final: { ranked: [{ id: 'a', name: 'علي', avatar: '🦁', colour: 0, score: 20, rank: 1 }, { id: 'b', name: 'سارة', avatar: '🐪', colour: 1, score: 20, rank: 1 }] } });
  ok(tvFinalAr.includes(' و ') && !tvFinalAr.includes(' & '), 'TV Arabic tied winners use و');
}

console.log(`test-i18n: ${checks} checks passed`);
