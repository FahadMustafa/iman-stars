/* global QUESTIONS, I18N, Sound, Narrator, Storage, FX, Badges, Cast */
// Game state, helpers and the rules of every round. Views live in views.js, buttons in actions.js.

const AVATARS = ['🦁', '🐪', '🐎', '🦅', '🐢', '🐬', '🌙', '⭐', '🌴', '📘', '🕌', '🌸', '🦋', '🐝', '🍉', '🚀', '🐧', '🦒',
  '🦊', '🐼', '🦉', '🐳', '🌵', '🍀', '🦜', '🐞', '🌻', '🐨', '🐯', '🦄'];
const ROUND_ORDER = ['mcq', 'tf', 'who', 'order', 'lightning', 'buzz', 'board', 'challenge']; // the Final Challenge is always last
const POINTS = { mcq: 10, tf: 10, who: [15, 10, 5], order: 15, orderPartial: 5, steal: 5, streak: 5, lightning: 5, buzz: 10, buzzWrong: 5, car: 10 };
const SECONDS = { 1: 35, 2: 25, 3: 20 };
const EXTRA_SECONDS = { who: 15, order: 15 };
const LIGHTNING_SECONDS = { 1: 45, 2: 40, 3: 35 };
const LIGHTNING_MAX = 15;
const RELAXED_LIGHTNING = 5; // untimed statements per player at the relaxed pace
const PACES = ['relaxed', 'standard', 'fast'];
// Answer windows in seconds for a pace, or null when there is no deadline. Head starts (BUZZ.lockMs) never change.
function paceSeconds(kind, level, pace = S.game?.pace || S.settings.pace) {
  const base = { question: SECONDS[level], who: SECONDS[level] + EXTRA_SECONDS.who, order: SECONDS[level] + EXTRA_SECONDS.order,
    lightning: LIGHTNING_SECONDS[level], buzzWait: BUZZ.waitSec, buzzAnswer: BUZZ.answerSec, buzzRetry: BUZZ.retrySec }[kind];
  if (pace === 'relaxed') return null;
  return pace === 'fast' ? Math.ceil(base * 0.75) : base;
}
const BUZZ = { lockMs: { 1: 0, 2: 1500, 3: 3000 }, answerSec: 8, waitSec: 25, retrySec: 15 };
const GOLDEN_CHANCE = 0.12;
const MAX_PLAYERS = 6;
const RECENT_GAMES = 2; // questions from this many previous games are not asked again
const OPTION_SHAPES = ['◆', '●', '▲', '■'];
const QUICK_GAME = { rounds: ['mcq', 'buzz', 'lightning', 'challenge'], perRound: 1 };
// Final Challenge tiers: how many choices the player sees and what a right answer earns. Nobody loses points.
const CHALLENGE_TIERS = { my: { choices: 2, points: 10 }, up: { choices: 3, points: 20 }, super: { choices: 4, points: 30 } };
const FLAG_REASONS = ['easy', 'hard', 'wrong', 'unclear', 'translation', 'source', 'other'];
const FLAG_ICONS = { easy: '😴', hard: '🧗', wrong: '❌', unclear: '🤔', translation: '🔤', source: '📖', other: '💬' };
const DEFAULT_SETTINGS = {
  v: 3,
  uiLang: 'ar',
  sound: true,
  vibrate: true,
  pace: 'standard',
  readAloud: true,
  surprises: true,
  perRound: 2,
  verifiedOnly: false,
  rounds: ['mcq', 'who', 'order', 'lightning', 'buzz', 'board', 'challenge'],
};

const MODES = ['quick', 'full', 'car', 'learn'];
const plain = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? o : {});
const SETTING_OK = {
  uiLang: (v) => v === 'ar' || v === 'en',
  sound: (v) => typeof v === 'boolean', vibrate: (v) => typeof v === 'boolean', readAloud: (v) => typeof v === 'boolean',
  surprises: (v) => typeof v === 'boolean', verifiedOnly: (v) => typeof v === 'boolean',
  perRound: (v) => [1, 2, 3].includes(v),
  mode: (v) => MODES.includes(v),
};

// Brings saved or imported settings up to date without switching back on rounds the family turned off.
// Anything of the wrong type is dropped, so the default for that setting applies.
function migrateSettings(saved = {}) {
  const src = plain(saved);
  const out = {};
  for (const [key, ok] of Object.entries(SETTING_OK)) if (ok(src[key])) out[key] = src[key];
  if (Array.isArray(src.rounds)) {
    let rounds = src.rounds.map((r) => (r === 'wager' ? 'challenge' : r));
    if (!src.v || src.v < 2) rounds = [...rounds, 'order', 'lightning', 'buzz']; // rounds added in v2
    out.rounds = ROUND_ORDER.filter((r) => rounds.includes(r));
    if (!out.rounds.length) delete out.rounds;
  }
  // v3 had a timer on/off switch: off becomes relaxed, on or missing becomes standard.
  out.pace = PACES.includes(src.pace) ? src.pace : src.timer === false ? 'relaxed' : 'standard';
  out.v = DEFAULT_SETTINGS.v;
  return out;
}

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
  updateReady: false, // a new version (questions or fixes) is waiting; load it at the home screen
};

const app = document.getElementById('app');
const byId = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
QUESTIONS.forEach((q) => { q.baseLevel = q.level; });

// ---------- helpers ----------

function tr(lang, key, vars) {
  // An unknown key may come from saved or imported data, so it is shown as text, never markup.
  let s = (Object.hasOwn(I18N[lang] || {}, key) ? I18N[lang][key] : Object.hasOwn(I18N.ar, key) ? I18N.ar[key] : esc(key));
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
  return s;
}
const t = (key, vars) => tr(S.settings.uiLang, key, vars);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0); // a count or score from saved data, always a number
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

// Guests start with two editable nicknames: a beginner and an adult.
function guestPlayers(lang) {
  return [
    { id: uid(), name: tr(lang, 'guestKid'), avatar: AVATARS[0], level: 1, lang },
    { id: uid(), name: tr(lang, 'guestAdult'), avatar: AVATARS[1], level: 3, lang },
  ];
}

function defaultPlayers(lang) {
  const names = lang === 'ar' ? ['بابا', 'ماما', 'اللاعب ٣', 'اللاعب ٤'] : ['Dad', 'Mum', 'Player 3', 'Player 4'];
  const levels = [3, 3, 2, 1];
  return names.map((name, i) => ({ id: uid(), name, avatar: AVATARS[i], level: levels[i], lang }));
}

function defaultNameSwap(name, from, to) {
  const fromDefaults = [
    tr(from, 'guestKid'), tr(from, 'guestAdult'),
    ...(from === 'ar' ? ['بابا', 'ماما', 'اللاعب ٣', 'اللاعب ٤'] : ['Dad', 'Mum', 'Player 3', 'Player 4']),
  ];
  const toDefaults = [
    tr(to, 'guestKid'), tr(to, 'guestAdult'),
    ...(to === 'ar' ? ['بابا', 'ماما', 'اللاعب ٣', 'اللاعب ٤'] : ['Dad', 'Mum', 'Player 3', 'Player 4']),
  ];
  const idx = fromDefaults.indexOf(name);
  if (idx >= 0) return toDefaults[idx];
  const m = from === 'ar' ? name.match(/^اللاعب ([1-6١-٦])$/) : name.match(/^Player ([1-6])$/);
  if (m) {
    const n = m[1].replace(/[١-٦]/, (d) => String(d.charCodeAt(0) - 0x660));
    return tr(to, 'playerN', { n });
  }
  return name;
}

// Switching the interface language brings every player along when they all shared the old language,
// leaving intentionally bilingual rosters untouched.
function setUiLang(next) {
  if (next !== 'ar' && next !== 'en') return;
  const prev = S.settings.uiLang;
  if (next === prev) return;
  S.settings.uiLang = next;
  if (S.players.length && S.players.every((p) => p.lang === prev)) {
    const existing = new Set(S.players.map((p) => p.name.trim().normalize().toLowerCase()));
    for (const p of S.players) {
      p.lang = next;
      const swapped = defaultNameSwap(p.name, prev, next);
      const key = swapped.trim().normalize().toLowerCase();
      if (swapped !== p.name && !existing.has(key)) {
        existing.delete(p.name.trim().normalize().toLowerCase());
        existing.add(key);
        p.name = swapped;
      }
    }
  }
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
const MIN_CODE = 8; // existing families keep working with 8+ characters
const NEW_CODE = 12;
// Why a new family code is refused ('short' or 'weak'), or '' when it is fine. Keep in step with functions/api/[name].js.
function codeProblem(code) {
  const norm = normCode(code);
  if (norm.length < NEW_CODE || norm.length > 60) return 'short';
  return /^\d+$/.test(norm) || /^(.)\1*$/u.test(norm) ? 'weak' : '';
}
const sameCode = (a, b) => !!a && !!b && normCode(a) === normCode(b);

// The default code: 18 random characters from 31 easy-to-read ones (no 0/o, 1/l/i), ~89 bits,
// grouped like "k7m-q2x-…". Older, shorter codes keep working; they're just easier to guess.
const CODE_CHARS = 'abcdefghjkmnpqrstuvwxyz23456789';
const STRONG_CODE = 16;
function suggestCode() {
  const out = [];
  while (out.length < 18) {
    for (const b of crypto.getRandomValues(new Uint8Array(32))) {
      if (b < 248 && out.length < 18) out.push(CODE_CHARS[b % 31]); // 248 = 8×31, no modulo bias
    }
  }
  return out.join('').match(/.{3}/g).join('-');
}

const joinLink = (code) => `${location.origin}${location.pathname}#join=${encodeURIComponent(code)}`;
const siteLink = () => `${location.origin}${location.pathname}`;

// Older saves stored a flag as just a date string.
function normalizeReview(review) {
  const flags = {};
  for (const [id, f] of Object.entries(plain(review?.flags))) {
    if (typeof f === 'string') flags[id] = { at: f, reasons: [], note: '', by: '' };
    else if (f && typeof f === 'object') {
      flags[id] = { ...f, at: String(f.at ?? ''), note: String(f.note ?? ''), by: String(f.by ?? ''),
        reasons: Array.isArray(f.reasons) ? FLAG_REASONS.filter((r) => f.reasons.includes(r)) : [] };
    }
  }
  const levels = Object.fromEntries(Object.entries(plain(review?.levels)).filter(([, l]) => [1, 2, 3].includes(l)));
  return { verified: plain(review?.verified), flags, retired: plain(review?.retired), levels };
}

// Saved, synced or imported players and games: wrong types are dropped or defaulted before anything renders them.
function cleanPlayer(p, i) {
  if (!p || typeof p !== 'object') return null;
  const out = {
    ...p,
    id: typeof p.id === 'string' && p.id ? p.id : `p${i}`,
    name: String(p.name ?? ''),
    avatar: AVATARS.includes(p.avatar) ? p.avatar : AVATARS[0],
    level: [1, 2, 3].includes(p.level) ? p.level : 1,
    lang: p.lang === 'en' ? 'en' : 'ar',
  };
  if (!Number.isInteger(out.colour)) delete out.colour;
  if (out.practised) out.practised = plain(out.practised);
  return out;
}
const cleanPlayers = (list) => (Array.isArray(list) ? list.map(cleanPlayer).filter(Boolean) : []);
function cleanGame(g) {
  if (!g || typeof g !== 'object' || Array.isArray(g)) return null;
  const stats = (st) => {
    const out = { cats: {} };
    for (const [k, v] of Object.entries(plain(st))) if (k !== 'cats') out[k] = num(v);
    for (const [cat, v] of Object.entries(plain(st?.cats))) if (Array.isArray(v)) out.cats[cat] = [num(v[0]), num(v[1])];
    return out;
  };
  const players = (Array.isArray(g.players) ? g.players : []).filter((p) => p && typeof p === 'object').map((p) => ({
    ...p, name: String(p.name ?? ''), score: num(p.score), correct: num(p.correct), answered: num(p.answered),
    level: [1, 2, 3].includes(p.level) ? p.level : 1, stats: stats(p.stats),
  }));
  return { ...g, mode: String(g.mode ?? ''), players, winners: Array.isArray(g.winners) ? g.winners.map(String) : [],
    qids: Array.isArray(g.qids) ? g.qids.filter((id) => typeof id === 'string') : [] };
}
const cleanHistory = (list) => (Array.isArray(list) ? list.map(cleanGame).filter(Boolean) : []);

// Parents can move a question to another level from the review screen.
function applyLevelOverrides() {
  for (const q of QUESTIONS) q.level = S.review.levels[q.id] ?? q.baseLevel;
}

function isUsable(q) {
  // A flag hides only the revision it was raised on, so a fixed question comes back.
  const flag = S.review.flags[q.id];
  if ((flag && (!flag.rev || flag.rev === revisionOf(q))) || S.review.retired[q.id]) return false;
  if (PUBLISHER.release && !publisherIds.has(q.id)) return false;
  if (!S.settings.verifiedOnly) return true;
  return !!S.review.verified[q.id];
}

const answerText = (q, lang) => (q.type === 'tf' ? tr(lang, q.answer ? 'true' : 'false')
  : q.type === 'order' ? q.items[lang].join(lang === 'ar' ? ' ← ' : ' → ')
    : q.options[lang][q.answer]);
const questionText = (q, lang) => (q.type === 'who' ? q.clues[lang].join(' / ') : q.q[lang]);

// ---------- persistence ----------

function saveProfiles() {
  if (!S.players.length || ['welcome','about','familyChoice','familyJoin','familyNew'].includes(S.screen)) return;
  if (S.screen === 'players' && !validRoster()) return;
  if (S.screen === 'portraits') return;
  Storage.save('profiles', { players: S.players, settings: S.settings });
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
const hasVoice = (lang) => 'speechSynthesis' in window && !!voiceFor(lang);
const canNarrate = (lang) => lang === 'ar' && typeof Narrator !== 'undefined' && Narrator.available();
const castSpeaks = (lang) => typeof Cast !== 'undefined' && Cast.speakOnTv(lang);
const canSpeak = (lang) => S.settings.readAloud && (castSpeaks(lang) || canNarrate(lang) || hasVoice(lang));

function speak(text, lang, onDone) {
  if (!S.settings.readAloud || !hasVoice(lang)) return onDone?.();
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  if (onDone) {
    let done = false;
    const finish = () => { if (!done) { done = true; onDone(); } };
    u.onend = u.onerror = finish;
    setTimeout(finish, 30000); // some voices never fire onend
  }
  u.voice = voiceFor(lang);
  u.lang = u.voice.lang;
  u.rate = 0.9;
  speechSynthesis.speak(u);
}

function speakQuestion(q, lang, turn, onDone, opts) {
  if (!canSpeak(lang)) return onDone?.();
  if (castSpeaks(lang)) return Cast.speak(q, lang, turn, onDone, opts);
  const fallbackText = opts?.onlyClue != null && q.type === 'who'
    ? q.clues[lang][opts.onlyClue]
    : questionSpeech(q, lang, turn);
  if (canNarrate(lang)) {
    Narrator.playQuestion(q, turn, {
      onlyClue: opts?.onlyClue,
      onDone,
      onFallback: (done) => speak(fallbackText, lang, done),
    });
    return;
  }
  speak(fallbackText, lang, onDone);
}

function stopSpeaking(triggerDone = false) {
  if (typeof Cast !== 'undefined') Cast.stopSpeak(triggerDone);
  if (typeof Narrator !== 'undefined') Narrator.stop(triggerDone);
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

// ---------- timer ----------

let timerInterval = null;
let timer = null; // { end, total, lastTick, onEnd, pausedLeft }

function startTimer(seconds, onEnd = () => answer(null)) {
  stopTimer();
  timer = { end: Date.now() + seconds * 1000, total: seconds * 1000, lastTick: null, onEnd };
  if (S.flagging || S.castPaused) pauseTimer();
  if (typeof checkpoint === 'function') checkpoint();
  castSync();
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

// Paused while the flag or cast sheet is open, so neither costs anyone time.
function pauseTimer() {
  if (timer && timer.pausedLeft == null) timer.pausedLeft = timer.end - Date.now();
  castSync();
}
function resumeTimer() {
  if (timer && timer.pausedLeft != null) {
    timer.end = Date.now() + timer.pausedLeft;
    timer.pausedLeft = null;
  }
  castSync();
}
// The TV mirrors this phone: send it a fresh snapshot after anything it shows changes.
function castSync() {
  if (typeof Cast !== 'undefined') Cast.syncState();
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
  S.codeShown = false; // a revealed family code hides again on navigation
  stopTimer();
  stopSpeaking();
  clearLater();
  if (S.flagging) closeFlag();
  FX.hideToast();
  FX.clearParticles();
  S.screen = screen;
  render();
  window.scrollTo(0, 0);
}

function render() {
  if (S.updateReady && S.screen === 'home') {
    location.reload();
    return;
  }
  const lang = S.settings.uiLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = dirOf(lang);
  document.title = t('title');
  const changed = lastScreen !== S.screen;
  const current = document.activeElement;
  const controls = 'button, input, select, [tabindex="0"]';
  const index = !changed && app.contains(current) ? [...app.querySelectorAll(controls)].indexOf(current) : -1;
  document.body.dataset.screen = S.screen;
  assignColours(S.players);
  app.innerHTML = (VIEWS[S.screen] || VIEWS.loading)();
  // Only animate the screen in when it changes, not on every re-render.
  const main = app.querySelector('.screen');
  if (main && changed) {
    main.classList.add('enter');
    const heading = main.querySelector('h1,h2') || main;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  } else if (index >= 0) {
    const next = app.querySelectorAll(controls)[index];
    if (next && next.dataset.action === current.dataset.action) next.focus({ preventScroll: true });
  }
  lastScreen = S.screen;
  FX.afterRender();
  AFTER_RENDER[S.screen]?.();
  checkpoint();
  castSync();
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
function makePicker() {
  const last = lastAskedIndex();
  const age = (q) => last[q.id] ?? -1; // -1 = never asked
  const recentFrom = S.history.length - RECENT_GAMES;
  const used = new Set();
  const picker = { used, shortage: false };

  // Optional probes for board tiles and shared categories may fail without cancelling a round.
  // fresh: never reuse a question from the recent games.
  picker.pick = (types, level, { cat = null, probe = false, fresh = false } = {}) => {
    const pool = QUESTIONS.filter((q) => types.includes(q.type) && q.level === level && (!cat || q.cat === cat) &&
      !used.has(q.id) && isUsable(q));
    if (!pool.length) {
      if (!probe) picker.shortage = true;
      return null;
    }
    // Skip recent questions; if only recent ones are left, reuse the longest-unseen.
    const notRecent = pool.filter((q) => age(q) < recentFrom);
    if (fresh && !notRecent.length) return null;
    const candidates = notRecent.length ? notRecent : pool;
    const oldest = Math.min(...candidates.map(age));
    const choices = candidates.filter((q) => age(q) === oldest);
    const q = choices[Math.floor(Math.random() * choices.length)];
    used.add(q.id);
    return q.id;
  };
  picker.release = (id) => used.delete(id);
  return picker;
}

// ---------- game setup ----------

const newStats = () => ({ steals: 0, bestStreak: 0, golden: 0, lightning: 0, buzzWins: 0, orderPerfect: 0, brave: 0, topTier: 0, cats: {} });

function freshGame(mode, rounds, picker) {
  const perPlayer = (v) => Object.fromEntries(S.players.map((p) => [p.id, typeof v === 'function' ? v() : v]));
  return {
    mode,
    id: uid() + uid(),
    pace: S.settings.pace,
    rounds,
    picker,
    r: 0,
    t: 0,
    scores: perPlayer(0),
    shown: perPlayer(0), // scores as last drawn, so changes can count up
    correct: perPlayer(0),
    answered: perPlayer(0),
    streak: perPlayer(0),
    stats: perPlayer(newStats),
    jokers: perPlayer(() => ({ fifty: true, double: true })),
    startedAt: Date.now(),
    saved: false,
  };
}

// Builds the rounds. Returns null if verified-only mode can't fill every turn at the right level.
function buildGame(preset) {
  const picker = makePicker();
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
        tiles.forEach((tile) => { tile.qid ||= picker.pick(['mcq', 'tf'], tile.level, { cat, probe: true, fresh }); });
        if (col) continue;
        if (tiles.filter((tile) => tile.qid).length >= 2) cols.push({ cat, tiles });
        else tiles.forEach((tile) => tile.qid && picker.release(tile.qid));
      }
      const count = cols.reduce((sum, c) => sum + c.tiles.filter((tile) => tile.qid).length, 0);
      if (count >= picks) break;
    }
    return { cols };
  }

  // Final Challenge: one shared category with an unused mcq at every player's level.
  // If no category can serve the whole family, each player gets a question from any category (labelled mixed).
  function buildChallenge(order) {
    const cats = shuffle([...new Set(QUESTIONS.map((q) => q.cat))]);
    for (const fresh of [true, false]) {
      for (const cat of cats) {
        const qids = order.map((p) => picker.pick(['mcq'], p.level, { cat, probe: true, fresh }));
        if (qids.every(Boolean)) return { cat, turns: order.map((p, i) => ({ pid: p.id, qid: qids[i] })) };
        qids.forEach((id) => id && picker.release(id));
      }
    }
    const turns = order.map((p) => ({ pid: p.id, qid: picker.pick(['mcq'], p.level) })).filter((x) => x.qid);
    return { cat: 'mixed', turns };
  }

  const n = S.players.length;
  const wanted = preset?.rounds ?? S.settings.rounds;
  const enabled = ROUND_ORDER.filter((type) => wanted.includes(type));
  const rounds = enabled.map((type, r) => {
    // Rotate who goes first each round.
    const order = S.players.map((_, i) => S.players[(i + r) % n]);
    if (type === 'challenge') return { type, ...buildChallenge(order) };
    if (type === 'board') {
      const turns = [];
      const board = buildBoard(n * perRound);
      const tiles = board.cols.reduce((sum, c) => sum + c.tiles.filter((tile) => tile.qid).length, 0);
      for (let k = 0; turns.length < Math.min(tiles, n * perRound); k++) turns.push({ pid: order[k % n].id });
      return { type, board, turns };
    }
    if (type === 'lightning') {
      // Statements are picked one at a time during the turn, so only answered ones are used up.
      const any = order.every(p => QUESTIONS.some(q => q.type === 'tf' && q.level === p.level && isUsable(q)));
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

  if (!rounds.length || picker.shortage || rounds.length !== enabled.length) return null;
  return freshGame(preset ? 'quick' : 'full', rounds, picker);
}

// Board points depend on the tile's level compared with the player's: own level 20, each level harder +10, easier −10.
const tilePoints = (tileLevel, playerLevel) => Math.max(5, 20 + 10 * (tileLevel - playerLevel));

function startGame(preset = S.lastPreset) {
  S.lastPreset = preset;
  const game = buildGame(preset);
  if (!game) return go('notEnough');
  S.game = game;
  startRound();
}

function startRound() {
  go(['buzz', 'challenge'].includes(curRound().type) ? 'roundIntro' : 'pass');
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

// ---------- the main question flow (mcq, tf, who, order, board, challenge) ----------

function beginQuestion(stealerId) {
  const turn = curTurn();
  const q = byId[turn.qid];
  turn.locked = false;
  turn.reveal = null;
  if (stealerId) {
    turn.stealer = stealerId;
  } else {
    turn.order = q.type === 'tf' ? null : shuffle((q.options?.ar || q.items.ar).map((_, i) => i));
    // Final Challenge: the right answer plus enough wrong ones for the chosen tier, shuffled once.
    if (turn.tier) {
      const wrong = turn.order.filter((i) => i !== q.answer).slice(0, CHALLENGE_TIERS[turn.tier].choices - 1);
      turn.order = shuffle([q.answer, ...wrong]);
    }
    turn.cluesShown = 1;
    turn.eliminated = [];
    turn.picked = [];
  }
  go('question');
  if (turn.golden && !stealerId) Sound.golden();
  if (!stealerId && !turn.speaking) startDeadline(turn);
}

// Beginners hear the question first; their clock starts once speech ends, fails or is cancelled.
function startDeadline(turn) {
  const q = byId[turn.qid];
  const sec = paceSeconds(q.type in EXTRA_SECONDS ? q.type : 'question', playerById(turn.pid).level);
  if (sec && S.screen === 'question' && !turn.locked && curTurn() === turn) startTimer(sec);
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

    if (roundType === 'challenge') {
      // The chosen tier's points once on a right answer, nothing lost otherwise. No multipliers or streak bonus.
      const points = correct ? CHALLENGE_TIERS[turn.tier].points : 0;
      if (correct) g.correct[pid]++;
      if (correct && turn.tier === 'super') g.stats[pid].topTier++;
      award(pid, points);
      turn.earned = { points, bonus: 0 };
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
    const canSteal = !correct && !['tf', 'order'].includes(q.type) && roundType !== 'challenge' && S.players.length > 1;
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
  after(FX.reduced ? 0 : correct ? 460 : 700, () => go(next));
}

function afterQuestionRender() {
  const turn = curTurn();
  const p = playerById(turn.stealer || turn.pid);
  // Read the question automatically for the youngest players.
  if (p.level === 1 && !turn.spoken && !turn.reveal) {
    turn.spoken = true;
    turn.speaking = !turn.stealer && canSpeak(p.lang);
    readQuestion(() => {
      if (!turn.speaking) return;
      turn.speaking = false;
      startDeadline(turn);
    });
  }
}

function questionSpeech(q, lang, turn) {
  const sep = lang === 'ar' ? '، ' : ', ';
  if (q.type === 'tf') return `${pick(q.q, lang)}. ${tr(lang, 'true')}${sep}${tr(lang, 'false')}`;
  if (q.type === 'order') return `${pick(q.q, lang)}. ${turn.order.map((i) => q.items[lang][i]).join(sep)}`;
  const options = turn.order.filter((i) => !turn.eliminated.includes(i)).map((i) => q.options[lang][i]);
  const intro = q.type === 'who' ? q.clues[lang].slice(0, turn.cluesShown).join('. ') : pick(q.q, lang);
  return `${intro}. ${options.join(sep)}`;
}

function readQuestion(onDone, opts) {
  const turn = curTurn();
  const q = byId[turn.qid];
  const lang = playerById(turn.stealer || turn.pid).lang;
  speakQuestion(q, lang, turn, onDone, opts);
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
  const sec = paceSeconds('lightning', p.level);
  if (sec) startTimer(sec, endLightning);
}

function nextLightning() {
  const turn = curTurn();
  const max = paceSeconds('lightning', 1) ? LIGHTNING_MAX : RELAXED_LIGHTNING;
  const qid = turn.log.length < max ? S.game.picker.pick(['tf'], playerById(turn.pid).level) : null;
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
  buzzClock('buzzWait', () => buzzReveal());
}

function buzzClock(kind, onEnd) {
  const sec = paceSeconds(kind, 1);
  if (sec) startTimer(sec, onEnd);
}

const buzzLockLeft = (turn, p) => (turn.unlocked ? 0 : Math.max(0, turn.start + BUZZ.lockMs[p.level] - Date.now()));

function buzz(pid) {
  const turn = curTurn();
  const p = playerById(pid);
  if (turn.buzzed || turn.result || turn.out.includes(pid) || buzzLockLeft(turn, p) > 0) return;
  stopTimer();
  stopSpeaking();
  turn.buzzed = pid;
  turn.untimed = false;
  Sound.buzz();
  FX.vibrate([40]);
  render();
  // Reset scroll and move focus before the answer clock; only time answers that all fit on screen.
  window.scrollTo(0, 0);
  buzzNeedsScroll();
  app.querySelector('[data-action="buzzAnswer"]:not(:disabled)')?.focus({ preventScroll: true });
  if (!turn.untimed) buzzClock('buzzAnswer', () => buzzAnswer(null));
}

// Recheck after rotation, a text resize or restoring to a shorter screen.
function buzzNeedsScroll() {
  if (S.screen !== 'buzz') return false;
  const turn = curTurn();
  if (!turn.buzzed || turn.result || turn.untimed) return !!turn.untimed;
  const choices = [...app.querySelectorAll('.buzz-options [data-action="buzzAnswer"]:not(:disabled)')];
  if (!choices.some(button => button.getBoundingClientRect().bottom + window.scrollY > window.innerHeight)) return false;
  stopTimer();
  turn.untimed = true;
  render();
  return true;
}

function buzzAnswer(value) {
  const g = S.game;
  const turn = curTurn();
  const pid = turn.buzzed;
  if (!pid || turn.result) return;
  const q = byId[turn.qid];
  if (value !== null && turn.eliminated.includes(Number(value))) return;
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
  turn.untimed = false;
  turn.unlocked = true;
  Sound.wrong();
  FX.vibrate([60, 40, 60]);
  const left = S.players.filter((p) => !turn.out.includes(p.id));
  const optionsLeft = turn.order.filter((i) => !turn.eliminated.includes(i));
  if (!left.length || optionsLeft.length <= 1) return buzzReveal();
  turn.wrongFlash = pid;
  render();
  buzzClock('buzzRetry', () => buzzReveal());
}

function buzzReveal() {
  const turn = curTurn();
  stopTimer();
  turn.buzzed = null;
  turn.result = { none: true };
  render();
}

// ---------- mystery stars: the last-place player picks one of three stars after a round ----------

const STAR_PRIZES = [
  { id: 'p5', points: 5 },
  { id: 'p10', points: 10 },
  { id: 'p15', points: 15 },
  { id: 'p20', points: 20 },
  { id: 'refill' },
  { id: 'everyone', points: 5 },
];

// Last place, with a fair random pick among ties.
function trailingPlayer() {
  const g = S.game;
  const low = Math.min(...S.players.map((p) => g.scores[p.id]));
  const lowest = S.players.filter((p) => g.scores[p.id] === low);
  return lowest[Math.floor(Math.random() * lowest.length)];
}

// A lifeline refill only counts if one is spent and a later round can still use 50:50 or ×2.
function refillUseful(pid) {
  const g = S.game;
  const spent = !g.jokers[pid].fifty || !g.jokers[pid].double;
  const later = g.rounds.slice(g.r + 1).some((r) => ['mcq', 'tf', 'who', 'order', 'board'].includes(r.type));
  return spent && later;
}

// Prizes are fixed before anyone touches a star, so rerenders and repeat taps can't change them.
function openStars() {
  const pid = trailingPlayer().id;
  const prizes = shuffle([...STAR_PRIZES]).slice(0, 3)
    .map((prize) => (prize.id === 'refill' && !refillUseful(pid) ? STAR_PRIZES[0] : prize));
  S.game.stars = { pid, prizes, picked: null };
  go('stars');
}

function pickStar(i) {
  const st = S.game.stars;
  if (!st || st.picked != null || !st.prizes[i]) return;
  st.picked = i;
  applyStar(st.pid, st.prizes[i]);
  Sound.reward();
  FX.vibrate([30, 30, 30]);
  render();
  FX.burstFrom(document.getElementById('starResult'));
}

function applyStar(pid, prize) {
  const g = S.game;
  if (prize.id === 'everyone') S.players.forEach((p) => award(p.id, prize.points));
  else if (prize.points) award(pid, prize.points);
  else if (prize.id === 'refill') Object.assign(g.jokers[pid], { fifty: true, double: true });
}

// ---------- car mode: one person reads, everyone shouts the answer ----------

function startCar() {
  const g = freshGame('car', [], makePicker());
  g.car = { level: S.carSetup.level, asked: [], outcomes: [], n: 0 };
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
  if (!qid) {
    if (c.asked.length) return go('final');
    S.game = null;
    return FX.toast(t('noPool'));
  }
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
  (g.car.outcomes ||= []).push(outcome(q.id, c.got.length ? 'correct' : 'miss'));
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
    id: g.id,
    outcomeVersion: 1,
    outcomes: gameOutcomes(g).map(o => ({ ...o, player: o.player < 0 ? -1 : result.findIndex(p => p.id === S.players[o.player].id) })),
    players: result.map((p) => ({
      name: p.name.trim(),
      avatar: p.avatar,
      colour: p.colour,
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
  const epoch = Storage.session;
  const history = cleanHistory(await Storage.addGame(record));
  if (epoch !== Storage.session) return;
  S.history = history;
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
  const map = Object.create(null);
  for (const game of S.history) {
    if (game.mode === 'learn' || game.mode === 'practice') continue;
    const winners = game.winners || [];
    for (const p of game.players || []) {
      const s = (map[p.name] ||= { name: p.name, avatar: p.avatar, games: 0, wins: 0, points: 0, best: 0, correct: 0, answered: 0 });
      s.avatar = p.avatar;
      s.colour = p.colour;
      s.games++;
      s.points += num(p.score);
      s.best = Math.max(s.best, num(p.score));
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

function openFlag(qid, displayLang) {
  const existing = S.review.flags[qid];
  S.flagging = {
    qid,
    lang: displayLang || S.settings.uiLang,
    reasons: existing ? [...existing.reasons] : [],
    note: existing?.note || '',
    existed: !!existing,
    send: true,
    sendNote: false,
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
    lang: f.lang,
    reasons: f.reasons,
    note: f.note.trim(),
    by: prev?.by || currentPlayerName(),
    rev: revisionOf(byId[f.qid]),
  };
  saveReview();
  const sent = f.send && f.reasons.length > 0 && navigator.onLine;
  if (sent) {
    const note = f.sendNote ? f.note.trim() : '';
    // shortcut: offline or failed reports are dropped (the family flag still works); queue them if reports go missing.
    fetch('api/report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...reportOf(f), ...(note ? { note } : {}) }),
    }).catch(() => {});
  }
  const qid = f.qid;
  closeFlag();
  FX.toast(`⚑ ${t(sent ? 'flagSent' : 'flagSaved')}`, { label: t('undo'), fn: () => removeFlag(qid, prev) });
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

// Deliberately omit notes, family credentials, names and history.
function reportOf(f) {
  const q = byId[f.qid];
  return {
    id: q.id, revision: revisionOf(q), language: f.lang === 'en' ? 'en' : 'ar',
    reasons: FLAG_REASONS.filter(r => f.reasons.includes(r)),
  };
}
const correction = (f) => JSON.stringify(reportOf(f));

function flagReport() {
  return Object.entries(S.review.flags).filter(([qid]) => Object.hasOwn(byId,qid))
    .map(([qid,f]) => correction({ ...f, qid })).join('\n');
}
