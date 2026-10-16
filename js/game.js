/* global QUESTIONS, I18N, Sound, Storage, FX, Badges */
// Game state, helpers and the rules of every round. Views live in views.js, buttons in actions.js.

const AVATARS = ['🦁', '🐪', '🐎', '🦅', '🐢', '🐬', '🌙', '⭐', '🌴', '📘', '🕌', '🌸', '🦋', '🐝', '🍉', '🚀', '🐧', '🦒',
  '🦊', '🐼', '🦉', '🐳', '🌵', '🍀', '🦜', '🐞', '🌻', '🐨', '🐯', '🦄'];
const ROUND_ORDER = ['mcq', 'tf', 'who', 'order', 'lightning', 'buzz', 'board', 'wager']; // wager is always the final round
const ROUND_ICONS = { mcq: '❓', tf: '⚖️', who: '🕵️', order: '🔢', lightning: '⚡', buzz: '🛎️', board: '🧩', wager: '🎲' };
const POINTS = { mcq: 10, tf: 10, who: [15, 10, 5], order: 15, orderPartial: 5, steal: 5, streak: 5, lightning: 5, buzz: 10, buzzWrong: 5, car: 10 };
const SECONDS = { 1: 35, 2: 25, 3: 20 };
const EXTRA_SECONDS = { who: 15, order: 15 };
const LIGHTNING_SECONDS = { 1: 45, 2: 40, 3: 35 };
const LIGHTNING_MAX = 15;
const BUZZ = { lockMs: { 1: 0, 2: 1500, 3: 3000 }, answerSec: 8, waitSec: 25, retrySec: 15 };
const GOLDEN_CHANCE = 0.12;
const MAX_PLAYERS = 6;
const RECENT_GAMES = 2; // questions from this many previous games are not asked again
const OPTION_SHAPES = ['◆', '●', '▲', '■'];
const QUICK_GAME = { rounds: ['mcq', 'buzz', 'lightning', 'wager'], perRound: 1 };
const FLAG_REASONS = ['easy', 'hard', 'wrong', 'unclear', 'translation', 'source', 'other'];
const FLAG_ICONS = { easy: '😴', hard: '🧗', wrong: '❌', unclear: '🤔', translation: '🔤', source: '📖', other: '💬' };
const DEFAULT_SETTINGS = {
  v: 2,
  uiLang: 'ar',
  sound: true,
  vibrate: true,
  timer: true,
  readAloud: true,
  surprises: true,
  perRound: 2,
  verifiedOnly: true,
  rounds: ['mcq', 'who', 'order', 'lightning', 'buzz', 'board', 'wager'],
};

const S = {
  screen: 'loading',
  settings: { ...DEFAULT_SETTINGS },
  players: [],
  history: [],
  review: { verified: {}, flags: {}, retired: {}, levels: {} },
  game: null,
  reviewFilter: { level: 'all', status: 'all', cat: 'all', search: '', limit: 40 },
  carSetup: { level: 'auto' },
  profileName: null,
  flagging: null,
  cfg: { multiFamily: false },
  onboard: { name: '', code: '', joinCode: '', error: '', busy: false, onboarding: false },
};

const app = document.getElementById('app');
const byId = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
QUESTIONS.forEach((q) => { q.baseLevel = q.level; });

// ---------- helpers ----------

function tr(lang, key, vars) {
  let s = I18N[lang]?.[key] ?? I18N.ar[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
  return s;
}
const t = (key, vars) => tr(S.settings.uiLang, key, vars);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const pick = (obj, lang) => (obj ? obj[lang] ?? obj.ar : '');
const dirOf = (lang) => (lang === 'ar' ? 'rtl' : 'ltr');
const stars = (n) => '⭐'.repeat(n);
const uid = () => Math.random().toString(36).slice(2, 9);
const playerById = (id) => S.players.find((p) => p.id === id);
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatDate(iso) {
  const d = new Date(iso);
  const lang = S.settings.uiLang;
  const greg = d.toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  let hijri = '';
  try {
    hijri = new Intl.DateTimeFormat(`${lang}-u-ca-islamic-umalqura-nu-latn`, { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  } catch {
    /* calendar not supported */
  }
  return hijri ? `${greg} · ${hijri}` : greg;
}

function defaultPlayers(lang) {
  const names = lang === 'ar' ? ['بابا', 'ماما', 'اللاعب ٣', 'اللاعب ٤'] : ['Dad', 'Mum', 'Player 3', 'Player 4'];
  const levels = [3, 3, 2, 1];
  return names.map((name, i) => ({ id: uid(), name, avatar: AVATARS[i], level: levels[i], lang }));
}

// ---------- family codes ----------

// Families pick their own code. Matching is forgiving: case, spaces, dashes, Arabic diacritics,
// letter variants (أ/ا, ة/ه, ى/ي) and Arabic digits don't matter. Keep in step with functions/api/[name].js.
function normCode(code) {
  return String(code || '').normalize('NFKC').toLowerCase()
    .replace(/[ً-ْٰـ]/g, '') // harakat, dagger alif, tatweel (U+064B–0652, 0670, 0640)
    .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x6f0))
    .replace(/[^\p{L}\p{N}]/gu, '');
}
const MIN_CODE = 8;
const sameCode = (a, b) => !!a && !!b && normCode(a) === normCode(b);

// Only if they want ideas: two friendly words and a number, e.g. "golden-palm-47".
const CODE_IDEAS = {
  en: [['golden', 'happy', 'brave', 'shining', 'clever', 'gentle', 'mighty', 'kind'], ['palm', 'falcon', 'moon', 'camel', 'lantern', 'dates', 'garden', 'stars']],
  ar: [['نخلة', 'صقر', 'قمر', 'نجمة', 'فانوس', 'بستان', 'هلال', 'غيمة'], ['ذهبية', 'سعيدة', 'شجاعة', 'لامعة', 'ذكية', 'لطيفة', 'عالية', 'كريمة']],
};
function suggestCode(lang) {
  const [a, b] = CODE_IDEAS[lang] || CODE_IDEAS.en;
  const r = crypto.getRandomValues(new Uint32Array(3));
  return `${a[r[0] % a.length]}-${b[r[1] % b.length]}-${10 + (r[2] % 90)}`;
}

const joinLink = (code) => `${location.origin}${location.pathname}#join=${encodeURIComponent(code)}`;
const siteLink = () => `${location.origin}${location.pathname}`;

// Older saves stored a flag as just a date string.
function normalizeReview(review) {
  const flags = {};
  for (const [id, f] of Object.entries(review?.flags || {})) {
    flags[id] = typeof f === 'string' ? { at: f, reasons: [], note: '', by: '' } : { reasons: [], note: '', by: '', ...f };
  }
  return { verified: review?.verified || {}, flags, retired: review?.retired || {}, levels: review?.levels || {} };
}

// Parents can move a question to another level from the review screen.
function applyLevelOverrides() {
  for (const q of QUESTIONS) q.level = S.review.levels[q.id] ?? q.baseLevel;
}

function isUsable(q, allowUnverified) {
  if (S.review.flags[q.id] || S.review.retired[q.id]) return false;
  if (allowUnverified || !S.settings.verifiedOnly) return true;
  return !!S.review.verified[q.id];
}

const answerText = (q, lang) => (q.type === 'tf' ? tr(lang, q.answer ? 'true' : 'false')
  : q.type === 'order' ? q.items[lang].join(lang === 'ar' ? ' ← ' : ' → ')
    : q.options[lang][q.answer]);
const questionText = (q, lang) => (q.type === 'who' ? q.clues[lang].join(' / ') : q.q[lang]);

// ---------- persistence ----------

let saveTimer = null;
function saveProfiles() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => Storage.save('profiles', { players: S.players, settings: S.settings }), 300);
}

function saveReview() {
  Storage.save('review', S.review);
}

// ---------- read aloud ----------

let voices = [];
function loadVoices() {
  if ('speechSynthesis' in window) voices = speechSynthesis.getVoices();
}
if ('speechSynthesis' in window) {
  loadVoices();
  speechSynthesis.onvoiceschanged = loadVoices;
}
const voiceFor = (lang) => voices.find((v) => v.lang.toLowerCase().startsWith(lang));
const canSpeak = (lang) => S.settings.readAloud && 'speechSynthesis' in window && !!voiceFor(lang);

function speak(text, lang) {
  if (!canSpeak(lang)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voiceFor(lang);
  u.lang = u.voice.lang;
  u.rate = 0.9;
  speechSynthesis.speak(u);
}

function stopSpeaking() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

// ---------- timer ----------

let timerInterval = null;
let timer = null; // { end, total, lastTick, onEnd, pausedLeft }

function startTimer(seconds, onEnd = () => answer(null)) {
  stopTimer();
  timer = { end: Date.now() + seconds * 1000, total: seconds * 1000, lastTick: null, onEnd };
  timerInterval = setInterval(tickTimer, 100);
  tickTimer();
}

function tickTimer() {
  if (!timer || timer.pausedLeft != null) return;
  const left = timer.end - Date.now();
  const fill = document.getElementById('timerFill');
  if (fill) {
    fill.style.width = `${Math.max(0, (left / timer.total) * 100)}%`;
    fill.classList.toggle('low', left < 6000);
  }
  const label = document.getElementById('timerSecs');
  if (label) label.textContent = Math.max(0, Math.ceil(left / 1000));
  const secs = Math.ceil(left / 1000);
  if (secs <= 5 && secs > 0 && secs !== timer.lastTick) {
    timer.lastTick = secs;
    Sound.tick();
  }
  if (left <= 0) {
    const { onEnd } = timer;
    stopTimer();
    onEnd();
  }
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timer = null;
}

// Paused while the flag sheet is open, so flagging never costs anyone time.
function pauseTimer() {
  if (timer && timer.pausedLeft == null) timer.pausedLeft = timer.end - Date.now();
}
function resumeTimer() {
  if (timer && timer.pausedLeft != null) {
    timer.end = Date.now() + timer.pausedLeft;
    timer.pausedLeft = null;
  }
}

// ---------- navigation ----------

let lastScreen = null;
const later = new Set(); // timeouts that belong to the current screen

function after(ms, fn) {
  const id = setTimeout(() => {
    later.delete(id);
    fn();
  }, ms);
  later.add(id);
  return id;
}

function clearLater() {
  later.forEach(clearTimeout);
  later.clear();
}

function go(screen) {
  stopTimer();
  stopSpeaking();
  clearLater();
  S.screen = screen;
  render();
  window.scrollTo(0, 0);
}

function render() {
  const lang = S.settings.uiLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = dirOf(lang);
  document.title = t('title');
  app.innerHTML = (VIEWS[S.screen] || VIEWS.loading)();
  // Only animate the screen in when it changes, not on every re-render.
  const main = app.querySelector('.screen');
  if (main && lastScreen !== S.screen) main.classList.add('enter');
  lastScreen = S.screen;
  FX.afterRender();
  AFTER_RENDER[S.screen]?.();
}

// ---------- question picking ----------

// For each question, the index of the last game it was asked in.
function lastAskedIndex() {
  const last = {};
  S.history.forEach((g, i) => {
    for (const id of g.qids || []) last[id] = i;
  });
  return last;
}

// A question is never repeated within a game, and questions from the last RECENT_GAMES games are skipped.
function makePicker(allowUnverified) {
  const last = lastAskedIndex();
  const age = (q) => last[q.id] ?? -1; // -1 = never asked
  const recentFrom = S.history.length - RECENT_GAMES;
  const used = new Set();
  const picker = { used, shortage: false };

  // strict: only this exact level (and category), no fallback — returns null if nothing fits.
  // fresh: never reuse a question from the recent games.
  picker.pick = (types, level, { cat = null, strict = false, fresh = false } = {}) => {
    const levelOrder = strict ? [level] : { 1: [1, 2, 3], 2: [2, 1, 3], 3: [3, 2, 1] }[level];
    for (const l of levelOrder) {
      const pool = QUESTIONS.filter((q) => types.includes(q.type) && q.level === l && (!cat || q.cat === cat) &&
        !used.has(q.id) && isUsable(q, allowUnverified));
      if (!pool.length) continue;
      // Skip recent questions; if only recent ones are left, reuse the longest-unseen.
      const notRecent = pool.filter((q) => age(q) < recentFrom);
      if (fresh && !notRecent.length) continue;
      const candidates = notRecent.length ? notRecent : pool;
      const oldest = Math.min(...candidates.map(age));
      const choices = candidates.filter((q) => age(q) === oldest);
      const q = choices[Math.floor(Math.random() * choices.length)];
      used.add(q.id);
      if (l !== level) picker.shortage = true;
      return q.id;
    }
    if (!strict) picker.shortage = true;
    return null;
  };
  picker.release = (id) => used.delete(id);
  return picker;
}

// ---------- game setup ----------

const newStats = () => ({ steals: 0, bestStreak: 0, golden: 0, lightning: 0, buzzWins: 0, orderPerfect: 0, brave: 0, allIn: 0, cats: {} });

function freshGame(mode, rounds, picker) {
  const perPlayer = (v) => Object.fromEntries(S.players.map((p) => [p.id, typeof v === 'function' ? v() : v]));
  return {
    mode,
    rounds,
    picker,
    r: 0,
    t: 0,
    scores: perPlayer(0),
    shown: perPlayer(0), // scores as last drawn, so changes can count up
    correct: perPlayer(0),
    answered: perPlayer(0),
    streak: perPlayer(0),
    bets: perPlayer(0),
    stats: perPlayer(newStats),
    jokers: perPlayer(() => ({ fifty: true, double: true, shield: false })),
    startedAt: Date.now(),
    saved: false,
  };
}

// Builds the rounds. Returns null if verified-only mode can't fill every turn at the right level.
function buildGame(allowUnverified, preset) {
  const picker = makePicker(allowUnverified);
  const perRound = preset?.perRound ?? S.settings.perRound;
  const surprises = S.settings.surprises;

  // Challenge board: columns of categories, rows of levels. Tile questions are mcq or true/false.
  function buildBoard(picks) {
    const target = Math.min(6, Math.max(4, Math.ceil(picks / 3) + 1));
    const cols = [];
    const cats = shuffle([...new Set(QUESTIONS.map((q) => q.cat))]);
    // First try fresh questions only; if the board is too thin, top it up with older ones.
    for (const fresh of [true, false]) {
      for (const cat of cats) {
        let col = cols.find((c) => c.cat === cat);
        if (!col && cols.length >= target) continue;
        const tiles = col ? col.tiles : [1, 2, 3].map((level) => ({ level, qid: null, used: false }));
        tiles.forEach((tile) => { tile.qid ||= picker.pick(['mcq', 'tf'], tile.level, { cat, strict: true, fresh }); });
        if (col) continue;
        if (tiles.filter((tile) => tile.qid).length >= 2) cols.push({ cat, tiles });
        else tiles.forEach((tile) => tile.qid && picker.release(tile.qid));
      }
      const count = cols.reduce((sum, c) => sum + c.tiles.filter((tile) => tile.qid).length, 0);
      if (count >= picks) break;
    }
    return { cols };
  }

  // Final wager: one category where every player gets a question at their own level.
  function buildWager(order) {
    const cats = shuffle([...new Set(QUESTIONS.map((q) => q.cat))]);
    for (const fresh of [true, false]) {
      for (const cat of cats) {
        const qids = order.map((p) => picker.pick(['mcq'], p.level, { cat, strict: true, fresh }));
        if (qids.every(Boolean)) return { cat, turns: order.map((p, i) => ({ pid: p.id, qid: qids[i] })) };
        qids.forEach((id) => id && picker.release(id));
      }
    }
    return null;
  }

  const n = S.players.length;
  const wanted = preset?.rounds ?? S.settings.rounds;
  const enabled = ROUND_ORDER.filter((type) => wanted.includes(type));
  const rounds = enabled.map((type, r) => {
    // Rotate who goes first each round.
    const order = S.players.map((_, i) => S.players[(i + r) % n]);
    if (type === 'wager') {
      const wager = buildWager(order);
      return wager ? { type, ...wager } : { type, turns: [] };
    }
    if (type === 'board') {
      const turns = [];
      const board = buildBoard(n * perRound);
      const tiles = board.cols.reduce((sum, c) => sum + c.tiles.filter((tile) => tile.qid).length, 0);
      for (let k = 0; turns.length < Math.min(tiles, n * perRound); k++) turns.push({ pid: order[k % n].id });
      return { type, board, turns };
    }
    if (type === 'lightning') {
      // Statements are picked one at a time during the turn, so only answered ones are used up.
      const any = QUESTIONS.some((q) => q.type === 'tf' && isUsable(q, allowUnverified));
      return { type, turns: any ? order.map((p) => ({ pid: p.id, qids: [] })) : [] };
    }
    if (type === 'buzz') {
      // Everyone at once. Questions rotate through the players' levels, easiest first.
      const levels = [...new Set(S.players.map((p) => p.level))].sort();
      const turns = [];
      const count = clamp(n * perRound, 4, 8);
      for (let k = 0; k < count; k++) {
        const qid = picker.pick(['mcq'], levels[k % levels.length]);
        if (qid) turns.push({ qid });
      }
      return { type, turns };
    }
    const turns = [];
    for (let k = 0; k < perRound; k++) {
      for (const p of order) {
        const qid = picker.pick([type], p.level);
        if (qid) turns.push({ pid: p.id, qid, golden: surprises && type !== 'order' && Math.random() < GOLDEN_CHANCE });
      }
    }
    return { type, turns };
  }).filter((r) => r.turns.length);

  const strict = S.settings.verifiedOnly && !allowUnverified;
  if (!rounds.length || (strict && picker.shortage)) return null;
  return freshGame(preset ? 'quick' : 'full', rounds, picker);
}

// Board points depend on the tile's level compared with the player's: own level 20, each level harder +10, easier −10.
const tilePoints = (tileLevel, playerLevel) => Math.max(5, 20 + 10 * (tileLevel - playerLevel));
const maxBet = (pid) => Math.max(S.game.scores[pid], 20);

function startGame(allowUnverified = false, preset = S.lastPreset) {
  S.lastPreset = preset;
  S.lastAllowUnverified = allowUnverified;
  const game = buildGame(allowUnverified, preset);
  if (!game) return go('notEnough');
  S.game = game;
  startRound();
}

// Wager rounds start with everyone betting half of what they can.
function startRound() {
  const g = S.game;
  if (curRound().type === 'wager') {
    for (const p of S.players) g.bets[p.id] = Math.floor(maxBet(p.id) / 2 / 5) * 5;
  }
  go('roundIntro');
}

const curRound = () => S.game.rounds[S.game.r];
const curTurn = () => curRound().turns[S.game.t];

function award(pid, points) {
  S.game.scores[pid] = Math.max(0, S.game.scores[pid] + points);
}

function countCat(pid, q, correct) {
  const cats = S.game.stats[pid].cats;
  const c = (cats[q.cat] ||= [0, 0]);
  c[1]++;
  if (correct) c[0]++;
}

function bumpStreak(pid, correct) {
  const g = S.game;
  if (!correct) {
    g.streak[pid] = 0;
    return 0;
  }
  g.streak[pid]++;
  g.stats[pid].bestStreak = Math.max(g.stats[pid].bestStreak, g.streak[pid]);
  return g.streak[pid] % 3 === 0 ? POINTS.streak : 0;
}

function orderScore(value) {
  const placed = (value || []).filter((v, i) => v === i).length;
  return { perfect: placed === 4, placed };
}

function isCorrect(q, value) {
  if (value === null || value === undefined) return false;
  if (q.type === 'tf') return String(q.answer) === String(value);
  if (q.type === 'order') return orderScore(value).perfect;
  return Number(value) === q.answer;
}

// ---------- the main question flow (mcq, tf, who, order, board, wager) ----------

function beginQuestion(stealerId) {
  const turn = curTurn();
  const q = byId[turn.qid];
  turn.locked = false;
  turn.reveal = null;
  if (stealerId) {
    turn.stealer = stealerId;
  } else {
    turn.order = q.type === 'tf' ? null : shuffle((q.options?.ar || q.items.ar).map((_, i) => i));
    turn.cluesShown = 1;
    turn.eliminated = [];
    turn.picked = [];
  }
  go('question');
  if (turn.golden && !stealerId) Sound.golden();
  const p = playerById(turn.pid);
  if (!stealerId && S.settings.timer) startTimer(SECONDS[p.level] + (EXTRA_SECONDS[q.type] || 0));
}

function answer(value) {
  const g = S.game;
  const turn = curTurn();
  if (!turn || turn.locked) return;
  const q = byId[turn.qid];
  turn.locked = true;
  stopTimer();
  stopSpeaking();
  if (q.type === 'order' && value === null) value = turn.picked.length ? turn.picked : null;

  const correct = isCorrect(q, value);
  const roundType = curRound().type;
  let next = 'feedback';

  if (turn.stealer) {
    turn.steal = { pid: turn.stealer, correct, value };
    if (correct) {
      award(turn.stealer, POINTS.steal);
      g.stats[turn.stealer].steals++;
    }
  } else {
    const pid = turn.pid;
    g.answered[pid]++;
    countCat(pid, q, correct);
    turn.result = { value, correct, timeout: value === null };

    if (roundType === 'wager') {
      // Win the bet or lose it (scores never go below zero). A shield from the wheel saves you once.
      const bet = g.bets[pid];
      const shielded = !correct && g.jokers[pid].shield && bet > 0;
      if (correct) g.correct[pid]++;
      if (correct && bet >= maxBet(pid) && bet > 0) g.stats[pid].allIn++;
      if (shielded) g.jokers[pid].shield = false;
      award(pid, correct ? bet : shielded ? 0 : -bet);
      turn.earned = { points: bet, bonus: 0, shielded };
    } else {
      const mult = (turn.double ? 2 : 1) * (turn.golden ? 2 : 1);
      let points = 0;
      if (correct) {
        g.correct[pid]++;
        if (roundType === 'board') points = turn.tile.points;
        else if (q.type === 'who') points = POINTS.who[turn.cluesShown - 1];
        else points = POINTS[q.type];
        if (turn.golden) g.stats[pid].golden++;
        if (q.type === 'order') g.stats[pid].orderPerfect++;
        if (roundType === 'board' && turn.tile.level > playerById(pid).level) g.stats[pid].brave++;
      } else if (q.type === 'order' && orderScore(value).placed >= 2) {
        points = POINTS.orderPartial;
      }
      const bonus = bumpStreak(pid, correct);
      points *= mult;
      award(pid, points + bonus);
      turn.earned = { points, bonus, partial: !correct && points > 0 };
      if (!correct && value !== null && q.type !== 'tf' && q.type !== 'order') turn.eliminated.push(Number(value));
    }
    const canSteal = !correct && !['tf', 'order'].includes(q.type) && roundType !== 'wager' && S.players.length > 1;
    if (canSteal) next = 'stealOffer';
  }

  // Show the result on the question itself for a moment before moving on.
  // When a steal is coming, don't give away the right answer yet.
  turn.reveal = { value, correct, showAnswer: next !== 'stealOffer' };
  render();
  if (correct) {
    Sound.correct();
    FX.vibrate([30]);
    FX.burstFrom(document.querySelector('.option.chosen') || document.querySelector('.q-card'));
  } else {
    Sound.wrong();
    FX.vibrate([60, 40, 60]);
  }
  after(correct ? 1100 : 1500, () => go(next));
}

function afterQuestionRender() {
  const turn = curTurn();
  const p = playerById(turn.stealer || turn.pid);
  // Read the question automatically for the youngest players.
  if (p.level === 1 && !turn.spoken && !turn.reveal) {
    turn.spoken = true;
    readQuestion();
  }
}

function questionSpeech(q, lang, turn) {
  if (q.type === 'tf') return `${pick(q.q, lang)}. ${tr(lang, 'true')}، ${tr(lang, 'false')}`;
  if (q.type === 'order') return `${pick(q.q, lang)}. ${turn.order.map((i) => q.items[lang][i]).join('، ')}`;
  const options = turn.order.filter((i) => !turn.eliminated.includes(i)).map((i) => q.options[lang][i]);
  const intro = q.type === 'who' ? q.clues[lang].slice(0, turn.cluesShown).join('. ') : pick(q.q, lang);
  return `${intro}. ${options.join('، ')}`;
}

function readQuestion() {
  const turn = curTurn();
  const q = byId[turn.qid];
  const lang = playerById(turn.stealer || turn.pid).lang;
  speak(questionSpeech(q, lang, turn), lang);
}

function nextTurn() {
  const g = S.game;
  g.t++;
  if (g.t < curRound().turns.length) {
    if (curRound().type === 'buzz') return startBuzz();
    return go('pass');
  }
  go(g.r === g.rounds.length - 1 ? 'final' : 'roundEnd');
}

function nextRound() {
  S.game.r++;
  S.game.t = 0;
  startRound();
}

// ---------- lightning round: true/false, as many as you can before time runs out ----------

function startLightning() {
  const turn = curTurn();
  const p = playerById(turn.pid);
  Object.assign(turn, { log: [], right: 0, wrong: 0, run: 0, done: false, flash: null });
  if (!nextLightning()) return;
  go('lightning');
  startTimer(LIGHTNING_SECONDS[p.level], endLightning);
}

function nextLightning() {
  const turn = curTurn();
  const qid = turn.log.length < LIGHTNING_MAX ? S.game.picker.pick(['tf'], playerById(turn.pid).level) : null;
  if (!qid) {
    endLightning();
    return false;
  }
  turn.qid = qid;
  turn.qids.push(qid);
  return true;
}

function lightningAnswer(value) {
  const turn = curTurn();
  if (turn.done || !turn.qid) return;
  const q = byId[turn.qid];
  const correct = String(q.answer) === value;
  const pid = turn.pid;
  turn.log.push({ qid: q.id, value, correct });
  S.game.answered[pid]++;
  countCat(pid, q, correct);
  if (correct) {
    turn.right++;
    turn.run++;
    S.game.correct[pid]++;
    Sound.streak(turn.run);
    FX.vibrate([15]);
  } else {
    turn.wrong++;
    turn.run = 0;
    Sound.wrong();
    FX.vibrate([60]);
  }
  turn.flash = correct ? 'good' : 'bad';
  if (nextLightning()) render();
}

function endLightning() {
  const turn = curTurn();
  if (turn.done) return;
  turn.done = true;
  stopTimer();
  const g = S.game;
  const pid = turn.pid;
  // A question shown when time ran out was never answered, so it can be asked again another time.
  if (turn.qid && !turn.log.some((l) => l.qid === turn.qid)) {
    turn.qids = turn.qids.filter((id) => id !== turn.qid);
  }
  turn.points = turn.right * POINTS.lightning * (turn.double ? 2 : 1);
  award(pid, turn.points);
  g.stats[pid].lightning = Math.max(g.stats[pid].lightning, turn.right);
  g.streak[pid] = 0;
  Sound.win();
  go('lightningEnd');
}

// ---------- buzz-in round: everyone at once, first to tap answers ----------

function startBuzz() {
  const turn = curTurn();
  const q = byId[turn.qid];
  Object.assign(turn, {
    order: shuffle(q.options.ar.map((_, i) => i)),
    eliminated: [],
    out: [],
    buzzed: null,
    result: null,
    unlocked: false,
    start: Date.now(),
  });
  go('buzz');
  startTimer(BUZZ.waitSec, () => buzzReveal());
}

const buzzLockLeft = (turn, p) => (turn.unlocked ? 0 : Math.max(0, turn.start + BUZZ.lockMs[p.level] - Date.now()));

function buzz(pid) {
  const turn = curTurn();
  const p = playerById(pid);
  if (turn.buzzed || turn.result || turn.out.includes(pid) || buzzLockLeft(turn, p) > 0) return;
  turn.buzzed = pid;
  Sound.buzz();
  FX.vibrate([40]);
  render();
  startTimer(BUZZ.answerSec, () => buzzAnswer(null));
}

function buzzAnswer(value) {
  const g = S.game;
  const turn = curTurn();
  const pid = turn.buzzed;
  if (!pid || turn.result) return;
  const q = byId[turn.qid];
  const correct = value !== null && Number(value) === q.answer;
  stopTimer();
  g.answered[pid]++;
  countCat(pid, q, correct);
  if (correct) {
    g.correct[pid]++;
    g.stats[pid].buzzWins++;
    award(pid, POINTS.buzz);
    turn.result = { pid, correct: true, value: Number(value) };
    render();
    Sound.correct();
    FX.vibrate([30]);
    FX.burstFrom(document.querySelector('.option.right'));
    return;
  }
  award(pid, -POINTS.buzzWrong);
  turn.out.push(pid);
  if (value !== null) turn.eliminated.push(Number(value));
  turn.buzzed = null;
  turn.unlocked = true;
  Sound.wrong();
  FX.vibrate([60, 40, 60]);
  const left = S.players.filter((p) => !turn.out.includes(p.id));
  const optionsLeft = turn.order.filter((i) => !turn.eliminated.includes(i));
  if (!left.length || optionsLeft.length <= 1) return buzzReveal();
  turn.wrongFlash = pid;
  render();
  startTimer(BUZZ.retrySec, () => buzzReveal());
}

function buzzReveal() {
  const turn = curTurn();
  stopTimer();
  turn.buzzed = null;
  turn.result = { none: true };
  render();
}

// ---------- comeback wheel: the last-place player spins after each round ----------

const WHEEL = [
  { id: 'p5', points: 5 },
  { id: 'fifty' },
  { id: 'p10', points: 10 },
  { id: 'shield' },
  { id: 'p15', points: 15 },
  { id: 'double' },
  { id: 'p20', points: 20 },
  { id: 'everyone', points: 5 },
];
const WHEEL_ICONS = { p5: '+5', p10: '+10', p15: '+15', p20: '+20', fifty: '50:50', double: '×2', shield: '🛡️', everyone: '🎁' };

function wheelPlayer() {
  const g = S.game;
  const low = Math.min(...S.players.map((p) => g.scores[p.id]));
  const lowest = S.players.filter((p) => g.scores[p.id] === low);
  return lowest[Math.floor(Math.random() * lowest.length)];
}

function spinWheel() {
  const g = S.game;
  const w = g.wheel;
  if (w.spinning || w.result != null) return;
  w.index = Math.floor(Math.random() * WHEEL.length);
  w.spinning = true;
  const slice = 360 / WHEEL.length;
  w.angle = 360 * 6 + (360 - w.index * slice) - slice / 2 + (Math.random() - 0.5) * slice * 0.6;
  const el = document.getElementById('wheel');
  if (el) el.style.transform = `rotate(${w.angle}deg)`;
  // Ticks that slow down with the wheel.
  let delay = 40;
  let elapsed = 0;
  const tick = () => {
    if (elapsed > 4200) return;
    Sound.wheelTick();
    elapsed += delay;
    delay *= 1.09;
    after(delay, tick);
  };
  tick();
  after(4600, () => {
    w.spinning = false;
    w.result = WHEEL[w.index];
    applyWheel(w.pid, w.result);
    Sound.reward();
    FX.vibrate([30, 30, 30]);
    render();
    FX.burstFrom(document.getElementById('wheelResult'));
  });
}

function applyWheel(pid, prize) {
  const g = S.game;
  if (prize.id === 'everyone') S.players.forEach((p) => award(p.id, prize.points));
  else if (prize.points) award(pid, prize.points);
  else if (prize.id === 'fifty') g.jokers[pid].fifty = true;
  else if (prize.id === 'double') g.jokers[pid].double = true;
  else if (prize.id === 'shield') g.jokers[pid].shield = true;
}

// ---------- car mode: one person reads, everyone shouts the answer ----------

function startCar() {
  const g = freshGame('car', [], makePicker(true));
  g.car = { level: S.carSetup.level, asked: [], n: 0 };
  S.game = g;
  nextCarQuestion();
}

function nextCarQuestion() {
  const g = S.game;
  const c = g.car;
  const levels = [...new Set(S.players.map((p) => p.level))].sort();
  const level = c.level === 'auto' ? levels[c.n % levels.length] : Number(c.level);
  const qid = g.picker.pick(['mcq', 'tf', 'who', 'order'], level);
  c.n++;
  if (!qid) return go('final');
  c.asked.push(qid);
  const q = byId[qid];
  const order = q.type === 'tf' ? [] : shuffle((q.options?.ar || q.items.ar).map((_, i) => i));
  c.cur = { qid, order, revealed: false, cluesShown: 1, got: [] };
  go('car');
}

function carAward() {
  const g = S.game;
  const c = g.car.cur;
  const q = byId[c.qid];
  for (const p of S.players) {
    const got = c.got.includes(p.id);
    g.answered[p.id]++;
    countCat(p.id, q, got);
    if (got) {
      g.correct[p.id]++;
      award(p.id, POINTS.car);
    }
    bumpStreak(p.id, got);
  }
}

// ---------- results ----------

function ranked() {
  const g = S.game;
  const sorted = [...S.players].sort((a, b) => g.scores[b.id] - g.scores[a.id]);
  let rank = 0;
  let prev = null;
  return sorted.map((p, i) => {
    if (g.scores[p.id] !== prev) rank = i + 1;
    prev = g.scores[p.id];
    return { ...p, score: g.scores[p.id], rank };
  });
}

function askedIds(g) {
  if (g.mode === 'car') return g.car.asked;
  return g.rounds.flatMap((r) => [
    ...r.turns.flatMap((tn) => tn.qids || (tn.qid ? [tn.qid] : [])),
  ]).filter(Boolean);
}

async function saveFinishedGame() {
  const g = S.game;
  if (g.saved) return;
  g.saved = true;
  const result = ranked();
  const before = Object.fromEntries(result.map((p) => [p.name.trim(), Badges.forPlayer(p.name.trim(), S.history)]));
  const record = {
    mode: g.mode,
    players: result.map((p) => ({
      name: p.name.trim(),
      avatar: p.avatar,
      level: p.level,
      score: p.score,
      correct: g.correct[p.id],
      answered: g.answered[p.id],
      stats: g.stats[p.id],
    })),
    winners: result.filter((p) => p.rank === 1 && p.score > 0).map((p) => p.name.trim()),
    qids: [...new Set(askedIds(g))],
    perRound: S.settings.perRound,
    durationSec: Math.round((Date.now() - g.startedAt) / 1000),
  };
  S.history = await Storage.addGame(record);
  // What each player unlocked in this game.
  g.unlocked = result.map((p) => {
    const name = p.name.trim();
    const now = Badges.forPlayer(name, S.history);
    return {
      player: p,
      badges: now.badges.filter((b) => !before[name].badges.some((x) => x.id === b.id)),
      rankUp: now.rank.index > before[name].rank.index ? now.rank : null,
    };
  }).filter((u) => u.badges.length || u.rankUp);
  return g.unlocked;
}

function standings() {
  const map = {};
  for (const game of S.history) {
    const winners = game.winners || [];
    for (const p of game.players || []) {
      const s = (map[p.name] ||= { name: p.name, avatar: p.avatar, games: 0, wins: 0, points: 0, best: 0, correct: 0, answered: 0 });
      s.avatar = p.avatar;
      s.games++;
      s.points += p.score;
      s.best = Math.max(s.best, p.score);
      s.correct += p.correct || 0;
      s.answered += p.answered || 0;
      if (winners.includes(p.name)) s.wins++;
    }
  }
  return Object.values(map).sort((a, b) => b.wins - a.wins || b.points - a.points);
}

// ---------- flagging ----------

// Who is playing right now, so a flag can say who raised it.
function currentPlayerName() {
  if (!S.game || S.game.mode === 'car') return '';
  const turn = S.game.rounds[S.game.r]?.turns[S.game.t];
  const p = turn && playerById(turn.stealer || turn.pid || turn.buzzed);
  return p ? p.name.trim() : '';
}

function openFlag(qid) {
  const existing = S.review.flags[qid];
  S.flagging = {
    qid,
    reasons: existing ? [...existing.reasons] : [],
    note: existing?.note || '',
    existed: !!existing,
  };
  pauseTimer();
  FX.openSheet();
}

function closeFlag() {
  S.flagging = null;
  FX.closeSheet();
  resumeTimer();
}

function saveFlag() {
  const f = S.flagging;
  if (!f) return;
  const prev = S.review.flags[f.qid];
  S.review.flags[f.qid] = {
    at: prev?.at || new Date().toISOString(),
    reasons: f.reasons,
    note: f.note.trim(),
    by: prev?.by || currentPlayerName(),
  };
  saveReview();
  const qid = f.qid;
  closeFlag();
  FX.toast(`⚑ ${t('flagSaved')}`, { label: t('undo'), fn: () => removeFlag(qid, prev) });
  if (S.screen !== 'question' && S.screen !== 'lightning' && S.screen !== 'buzz') render();
  else refreshFlagButtons();
}

function removeFlag(qid, restore) {
  if (restore) S.review.flags[qid] = restore;
  else delete S.review.flags[qid];
  saveReview();
  if (S.flagging) closeFlag();
  if (['question', 'lightning', 'buzz'].includes(S.screen)) refreshFlagButtons();
  else render();
}

// Update the little flag buttons without re-rendering a question mid-answer.
function refreshFlagButtons() {
  document.querySelectorAll('[data-action="flag"]').forEach((el) => {
    el.classList.toggle('on', !!S.review.flags[el.dataset.id]);
  });
}

// A plain-text list of flagged questions, ready to paste into a message (or to Claude) for fixing.
function flagReport() {
  const lines = [`Iman Stars — ${Object.keys(S.review.flags).length} flagged questions (${new Date().toISOString().slice(0, 10)})`, ''];
  for (const [id, f] of Object.entries(S.review.flags)) {
    const q = byId[id];
    if (!q) continue;
    const reasons = f.reasons.map((r) => tr('en', `flag_${r}`)).join(', ') || '—';
    lines.push(`[${id}] level ${q.level}${q.level !== q.baseLevel ? ` (was ${q.baseLevel})` : ''} · ${q.type} · ${q.cat}`);
    lines.push(`Reasons: ${reasons}${f.note ? ` — Note: "${f.note}"` : ''}${f.by ? ` — by ${f.by}` : ''}`);
    lines.push(`Q (en): ${questionText(q, 'en')}`);
    lines.push(`Q (ar): ${questionText(q, 'ar')}`);
    lines.push(`Answer: ${answerText(q, 'en')} / ${answerText(q, 'ar')}`);
    if (q.options && q.type !== 'tf') lines.push(`Options: ${q.options.en.join(' | ')}`);
    lines.push(`Source: ${q.source.en}`);
    lines.push('');
  }
  return lines.join('\n');
}
