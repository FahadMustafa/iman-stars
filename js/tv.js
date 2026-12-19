/* global QUESTIONS, I18N, Sound, Narrator, FX, QR, icon, portrait, roundIcon, subjectIcon, badgeIcon, PLAYER_COLOURS */
// TV stage: shows a game driven from a phone over the cast WebSocket (protocol v1). Display only, no controls.
// Written for 2019-era Smart TV browsers: no optional chaining, no ??, no Object.hasOwn, no replaceAll.

// art.js and fx.js expect these game.js globals; the TV does not load game.js.
// Keep AVATARS in step with js/game.js (portraits are looked up by index).
const AVATARS = ['🦁', '🐪', '🐎', '🦅', '🐢', '🐬', '🌙', '⭐', '🌴', '📘', '🕌', '🌸', '🦋', '🐝', '🍉', '🚀', '🐧', '🦒',
  '🦊', '🐼', '🦉', '🐳', '🌵', '🍀', '🦜', '🐞', '🌻', '🐨', '🐯', '🦄'];
const S = { settings: { uiLang: 'ar', vibrate: false, readAloud: false }, game: null, flagging: null };
const app = document.getElementById('app');
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const byId = {};
QUESTIONS.forEach((q) => { byId[q.id] = q; });

const TV = (function () {
  const CAST_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const CODE_LEN = 6; // keep in step with CODE_RE in tools/cast-relay.js
  const SHAPES = ['◆', '●', '▲', '■'];
  const POINTS = { steal: 5, buzz: 10, who: [15, 10, 5] };
  const LOBBY = { home: 1, modes: 1, players: 1, settings: 1, leaderboard: 1, review: 1, constellation: 1, profile: 1,
    carSetup: 1, welcome: 1, about: 1, portraits: 1, loading: 1, familyChoice: 1, familyNew: 1, familyJoin: 1, familyReady: 1 };
  const SOUND_FNS = { tap: 1, correct: 1, wrong: 1, clue: 1, turn: 1, tick: 1, win: 1, streak: 1, golden: 1, buzz: 1, reward: 1, drumroll: 1, badge: 1 };
  const TEXT = {
    ar: {
      castTitle: 'اعرضوا اللعبة على هذه الشاشة', scan: 'امسحوا الرمز بالهاتف أو افتحوا', enterCode: 'وأدخلوا الرمز',
      unlock: 'تفعيل صوت الشاشة', soundOn: 'صوت الشاشة يعمل', waitingHost: 'بانتظار بدء اللعبة من الهاتف…',
      connecting: 'جارٍ الاتصال…', online: 'جاهز للاقتران', paired: 'متصل بالهاتف', reconnecting: 'إعادة الاتصال…',
      phoneGone: 'انقطع الهاتف — بانتظار عودته…', showCode: 'عرض الرمز', newCode: 'رمز جديد', replaced: 'فُتحت الشاشة في مكان آخر.',
      reconnect: 'إعادة الاتصال', nextUp: 'الدور التالي', tierWait: 'يختار التحدّي…', paused: 'اللعبة متوقفة مؤقتًا',
      unknownQ: 'حدّثوا الصفحة لتحميل أحدث الأسئلة.', checkHost: 'غيّروا الإعدادات من الهاتف.', points: 'نقطة',
    },
    en: {
      castTitle: 'Show the game on this screen', scan: 'Scan with your phone or open', enterCode: 'and enter the code',
      unlock: 'Enable TV sound', soundOn: 'TV sound is on', waitingHost: 'Waiting for the phone to start the game…',
      connecting: 'Connecting…', online: 'Ready to pair', paired: 'Phone connected', reconnecting: 'Reconnecting…',
      phoneGone: 'Phone disconnected — waiting to reconnect…', showCode: 'Show code', newCode: 'New code', replaced: 'This screen was opened somewhere else.',
      reconnect: 'Reconnect', nextUp: 'Next up', tierWait: 'Choosing a challenge…', paused: 'Game paused',
      unknownQ: 'Reload this page to load the latest questions.', checkHost: 'Change the settings on the phone.', points: 'points',
    },
  };

  // ---------- small helpers ----------
  const has = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
  const or = (v, d) => (v == null ? d : v);
  const num = (v) => (isFinite(Number(v)) ? Number(v) : 0); // numbers from the phone's snapshot, never markup
  function tr(lang, key, vars) {
    const table = I18N[lang] || I18N.ar;
    // Keys built from the cast socket may be anything: an unknown one is shown as text, never markup.
    let s = has(table, key) ? table[key] : has(I18N.ar, key) ? I18N.ar[key] : esc(key);
    if (vars) Object.keys(vars).forEach((k) => { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }
  const lang = () => S.settings.uiLang;
  const t = (key, vars) => tr(lang(), key, vars);
  const tx = (key, l) => (TEXT[l || lang()] || TEXT.ar)[key];
  const dirOf = (l) => (l === 'ar' ? 'rtl' : 'ltr');
  const starsOf = (n) => '⭐'.repeat(Math.max(0, n | 0));
  const answerText = (q, l) => (q.type === 'tf' ? tr(l, q.answer ? 'true' : 'false')
    : q.type === 'order' ? q.items[l].join(l === 'ar' ? ' ← ' : ' → ') : q.options[l][q.answer]);

  function randomToken(len) {
    const hex = '0123456789abcdef';
    let s = '';
    const bytes = new Uint8Array(len);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(bytes);
    else for (let i = 0; i < len; i++) bytes[i] = Math.floor(Math.random() * 256);
    for (let i = 0; i < len; i++) s += hex[bytes[i] % 16];
    return s;
  }
  function randomCode() {
    const bytes = new Uint8Array(CODE_LEN);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(bytes);
    else for (let i = 0; i < CODE_LEN; i++) bytes[i] = Math.floor(Math.random() * 256);
    let s = '';
    for (let i = 0; i < CODE_LEN; i++) s += CAST_CHARS[bytes[i] % CAST_CHARS.length];
    return s;
  }
  function store(key, value) {
    try { if (value == null) sessionStorage.removeItem(key); else sessionStorage.setItem(key, value); } catch (e) { /* private mode */ }
  }
  function load(key) {
    try { return sessionStorage.getItem(key); } catch (e) { return null; }
  }

  // ---------- state ----------
  const st = {
    code: null, token: null, ws: null, conn: 'connecting', // connecting | open | closed | replaced
    paired: false, hostConnected: false, hostGoneAt: 0, forcePairing: false,
    state: null, lastSeq: -1, at: 0, // performance.now() when the state arrived (anchors timer and buzz locks)
    soundReady: false, backoff: 1000, retryTimer: null, pingTimer: null, goneTimer: null,
    shown: {}, lastHtml: '', wakeLock: null,
  };

  function newCode() {
    st.code = randomCode();
    st.token = randomToken(24);
    store('imanstars_tv_code', st.code);
    store('imanstars_tv_token', st.token);
  }
  function initCode() {
    const code = load('imanstars_tv_code');
    const token = load('imanstars_tv_token');
    const valid = code && code.length === CODE_LEN && code.split('').every((c) => CAST_CHARS.indexOf(c) >= 0) && token && /^[0-9a-z]{24}$/i.test(token);
    if (valid) { st.code = code; st.token = token; } else newCode();
  }

  // ---------- players ----------
  function normPlayer(p) {
    const out = Object.assign({}, p);
    if (typeof out.colour === 'string') { // accept '#55D8C3' as well as an index into PLAYER_COLOURS
      const i = PLAYER_COLOURS.indexOf(out.colour.toUpperCase());
      if (i >= 0) out.colour = i; else delete out.colour;
    }
    if (!(out.colour >= 0 && out.colour % 1 === 0)) delete out.colour;
    out.level = [1, 2, 3].indexOf(out.level) >= 0 ? out.level : 1;
    out.lang = out.lang === 'en' ? 'en' : 'ar';
    return out;
  }
  const players = () => (st.state && st.state.players) || [];
  function playerById(id) {
    const list = players();
    for (let i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  const colourOf = (p) => (p ? ((p.colour >= 0 && p.colour % 1 === 0 && PLAYER_COLOURS[p.colour]) || PLAYER_COLOURS[Math.max(0, AVATARS.indexOf(p.avatar)) % 6]) : '#fff');
  const face = (p) => (p ? portrait(p) : '');
  const name = (p) => (p ? `<bdi>${esc(p.name)}</bdi>` : '');

  // ---------- network ----------
  function send(obj) {
    if (st.ws && st.ws.readyState === 1) {
      try { st.ws.send(JSON.stringify(obj)); } catch (e) { /* closing */ }
    }
  }
  let voices = [];
  function loadVoices() { if ('speechSynthesis' in window) voices = speechSynthesis.getVoices() || []; }
  function voiceFor(l) { for (let i = 0; i < voices.length; i++) if (String(voices[i].lang).toLowerCase().indexOf(l) === 0) return voices[i]; return null; }
  const narratorOk = () => typeof Narrator !== 'undefined' && Narrator.available();
  function sendCaps() {
    send({
      type: 'tv_caps', soundReady: st.soundReady, hasEnVoice: !!voiceFor('en'),
      hasArVoice: !!voiceFor('ar') || narratorOk(), // Arabic narration clips count as an Arabic voice
      width: window.innerWidth, height: window.innerHeight,
    });
  }

  function connect() {
    clearTimeout(st.retryTimer);
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    const url = `${proto}//${location.host}/api/cast?role=tv&code=${encodeURIComponent(st.code)}&token=${encodeURIComponent(st.token)}`;
    let ws;
    try { ws = new WebSocket(url); } catch (e) { scheduleRetry(); return; }
    st.ws = ws;
    st.conn = 'connecting';
    render();
    ws.onopen = () => {
      if (st.ws !== ws) return;
      st.conn = 'open';
      st.backoff = 1000;
      clearInterval(st.pingTimer);
      st.pingTimer = setInterval(() => send({ type: 'ping' }), 25000);
      render();
    };
    ws.onmessage = (ev) => {
      if (st.ws !== ws) return;
      let msg;
      try { msg = JSON.parse(ev.data); } catch (e) { return; }
      if (msg && typeof msg.type === 'string') handle(msg);
    };
    ws.onclose = (ev) => {
      if (st.ws !== ws) return;
      clearInterval(st.pingTimer);
      st.ws = null;
      if (ev.code === 4009) { // room_in_use: someone has this code, take a fresh one
        newCode();
        resetStage();
        connect();
        return;
      }
      if (ev.code === 4010) { // replaced by another TV with our token: stay quiet
        st.conn = 'replaced';
        render();
        return;
      }
      st.conn = 'closed';
      render();
      scheduleRetry();
    };
  }
  function scheduleRetry() {
    clearTimeout(st.retryTimer);
    st.retryTimer = setTimeout(connect, st.backoff);
    st.backoff = Math.min(10000, st.backoff * 2);
  }
  // Drop the socket on purpose and come back under a fresh code (old host cannot rejoin).
  function rotate() {
    const old = st.ws;
    st.ws = null;
    if (old) { try { old.close(1000); } catch (e) { /* already closed */ } }
    newCode();
    resetStage();
    st.backoff = 1000;
    connect();
  }
  function resetStage() {
    st.paired = false;
    st.hostConnected = false;
    st.forcePairing = false;
    st.state = null;
    st.lastSeq = -1;
    st.shown = {};
    clearTimeout(st.goneTimer);
    stopSpeaking();
    if (typeof FX !== 'undefined') FX.clearParticles();
  }

  function handle(msg) {
    switch (msg.type) {
      case 'welcome':
        st.paired = !!msg.paired;
        st.hostConnected = !!msg.paired;
        sendCaps();
        if (msg.paired) send({ type: 'request_state' });
        break;
      case 'peer':
        if (msg.role !== 'host') break;
        if (msg.connected) {
          st.paired = true;
          st.hostConnected = true;
          st.forcePairing = false;
          st.lastSeq = -1;
          clearTimeout(st.goneTimer);
          sendCaps();
          send({ type: 'request_state' });
        } else {
          st.hostConnected = false;
          clearTimeout(st.goneTimer);
          st.goneTimer = setTimeout(() => { st.forcePairing = true; render(); }, 60000);
        }
        break;
      case 'unpaired':
        rotate();
        return;
      case 'pong':
        break;
      case 'state':
        onState(msg);
        break;
      case 'cue':
        cue(msg);
        return;
      default:
        return;
    }
    render();
  }

  function onState(msg) {
    if (typeof msg.seq === 'number') {
      if (msg.seq < st.lastSeq) return;
      st.lastSeq = msg.seq;
    }
    const players = Array.isArray(msg.players) ? msg.players.filter((p) => p && typeof p.id === 'string').map(normPlayer) : [];
    st.state = Object.assign({}, msg, { players });
    st.at = performance.now();
    st.paired = true;
    st.hostConnected = true;
    S.settings.uiLang = msg.uiLang === 'en' ? 'en' : 'ar';
    S.settings.readAloud = !!msg.readAloud;
    if (typeof Sound !== 'undefined') Sound.setEnabled(tvAudio() && !!msg.soundEnabled);
    if (!msg.game || !msg.game.scores) st.shown = {};
  }
  const tvAudio = () => !!st.state && st.state.audioTarget === 'tv';

  // ---------- cues ----------
  function cue(msg) {
    const s = st.state;
    if (msg.kind === 'sound') {
      if (s && s.soundEnabled && tvAudio() && typeof Sound !== 'undefined' && has(SOUND_FNS, msg.fn)) Sound[msg.fn](msg.arg);
    } else if (msg.kind === 'fx') {
      if (typeof FX === 'undefined') return;
      if (msg.fn === 'burst') FX.burst();
      else if (msg.fn === 'burstCenter') {
        const el = document.querySelector('.tv-option.right, .tv-option.chosen, .tv-card, #app');
        FX.burstFrom(el, msg.count || 50);
      }
    } else if (msg.kind === 'speak') {
      if (s && s.readAloud && tvAudio()) speakQuestion(byId[msg.qid], msg.lang === 'en' ? 'en' : 'ar', msg.turn, msg.onlyClue);
      else send({ type: 'speak_done' });
    } else if (msg.kind === 'stopSpeak') {
      stopSpeaking();
    }
  }

  function speechText(q, l, turn, onlyClue) {
    const pickQ = (o) => (o ? (o[l] != null ? o[l] : o.ar) : '');
    const sep = l === 'ar' ? '، ' : ', ';
    if (q.type === 'who' && onlyClue != null) return q.clues[l][onlyClue] || '';
    const order = (turn && Array.isArray(turn.order)) ? turn.order : null;
    if (q.type === 'tf') return `${pickQ(q.q)}. ${tr(l, 'true')}${sep}${tr(l, 'false')}`;
    if (q.type === 'order') return `${pickQ(q.q)}. ${(order || [0, 1, 2, 3]).map((i) => q.items[l][i]).join(sep)}`;
    const elim = (turn && turn.eliminated) || [];
    const opts = (order || q.options[l].map((_, i) => i)).filter((i) => elim.indexOf(i) < 0).map((i) => q.options[l][i]);
    const intro = q.type === 'who' ? q.clues[l].slice(0, (turn && turn.cluesShown) || 1).join('. ') : pickQ(q.q);
    return `${intro}. ${opts.join(sep)}`;
  }
  function deviceSpeak(text, l, onDone) {
    const v = voiceFor(l);
    if (!v || !text) { if (onDone) onDone(); return; }
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      let done = false;
      const finish = () => { if (!done) { done = true; if (onDone) onDone(); } };
      u.onend = u.onerror = finish;
      u.voice = v;
      u.lang = v.lang;
      u.rate = 0.9;
      speechSynthesis.speak(u);
    } catch (e) { if (onDone) onDone(); }
  }
  function speakQuestion(q, l, turn, onlyClue) {
    const notifyDone = () => send({ type: 'speak_done' });
    if (!q) { notifyDone(); return; }
    const text = speechText(q, l, turn, onlyClue);
    if (l === 'ar' && narratorOk()) {
      Narrator.playQuestion(q, turn || null, {
        onlyClue: onlyClue == null ? undefined : onlyClue,
        onDone: notifyDone,
        onFallback: (done) => { deviceSpeak(text, l, () => { if (done) done(); }); },
      });
      return;
    }
    deviceSpeak(text, l, notifyDone);
  }
  function stopSpeaking() {
    if (typeof Narrator !== 'undefined') Narrator.stop();
    if ('speechSynthesis' in window) { try { speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
  }

  // ---------- audio unlock, fullscreen, wake lock ----------
  function unlockAudio(fromButton) {
    if (typeof Sound !== 'undefined') {
      const ac = Sound.unlock();
      const ready = !!ac;
      if (fromButton && ready) {
        Sound.setEnabled(true);
        Sound.reward();
        if (st.state) Sound.setEnabled(tvAudio() && !!st.state.soundEnabled);
      }
      if (ready && !st.soundReady) {
        st.soundReady = true;
        sendCaps();
        render();
      }
    }
    if (fromButton) {
      const el = document.documentElement;
      const req = el.requestFullscreen || el.webkitRequestFullscreen;
      if (req && !document.fullscreenElement && !document.webkitFullscreenElement) {
        try { const p = req.call(el); if (p && p.catch) p.catch(() => {}); } catch (e) { /* not allowed */ }
      }
    }
  }
  async function keepAwake() {
    if (document.visibilityState !== 'visible' || !navigator.wakeLock || st.wakeLock) return;
    try {
      st.wakeLock = await navigator.wakeLock.request('screen');
      st.wakeLock.addEventListener('release', () => { st.wakeLock = null; });
    } catch (e) { st.wakeLock = null; }
  }

  // ---------- shared pieces ----------
  function strip(activeId) {
    const g = st.state.game;
    if (!g || !g.scores) return '';
    const streak = g.streak || {};
    return `<div class="tv-strip count-${players().length}">${players().map((p) => `
      <div class="tv-chip ${p.id === activeId ? 'active' : ''}" style="--player:${colourOf(p)}">
        <span class="tv-chip-face">${face(p)}</span>
        <span class="tv-chip-name">${name(p)}</span>
        <b class="tv-chip-score" data-score="${esc(p.id)}">${num(g.scores[p.id])}</b>
        ${num(streak[p.id]) >= 2 ? `<span class="tv-streak">🔥${num(streak[p.id])}</span>` : ''}
      </div>`).join('')}</div>`;
  }
  function roundLabel() {
    const g = st.state.game;
    if (!g) return '';
    if (g.mode === 'car') return `${icon('car')} ${t('carMode')}${g.car ? ` · ${num(g.car.n)}` : ''}`;
    if (!g.round) return '';
    return `${roundIcon(g.round.type)} ${t('roundN', { n: (g.r | 0) + 1, total: num(or(g.totalRounds, 1)) })} · ${t(`type_${g.round.type}`)}`;
  }
  function timerBar() {
    const tm = st.state.timer;
    if (!tm || !tm.totalMs) return '<div class="tv-timer-space"></div>';
    return `<div class="tv-timer">${tm.withSeconds ? '<span class="tv-timer-secs" id="tvTimerSecs"></span>' : ''}<div class="tv-timer-track"><div class="tv-timer-fill" id="tvTimerFill"></div></div></div>`;
  }
  function frame(body, opts) {
    const o = opts || {};
    const s = st.state;
    return `<div class="tv tv-${o.cls || 'plain'}">
      <header class="tv-top">
        <div class="tv-round">${o.label != null ? o.label : roundLabel()}</div>
        <div class="tv-pills">${pills()}</div>
      </header>
      <main class="tv-stage">${body}</main>
      ${o.strip === false ? '' : strip(o.active)}
      ${s && s.paused ? `<div class="tv-paused"><span>${icon('pause')} ${tx('paused')}</span></div>` : ''}
    </div>`;
  }
  function pills() {
    let out = '';
    if (st.conn !== 'open' && st.conn !== 'replaced') out += `<span class="tv-pill warn">⟳ ${tx('reconnecting')}</span>`;
    if (st.paired && !st.hostConnected && st.conn === 'open') {
      out += `<span class="tv-pill warn">📱 ${tx('phoneGone')}</span>
        <button class="tv-pill-btn" data-tv="pair">${tx('showCode')}</button>`;
    }
    if (st.state && tvAudio() && !st.soundReady) out += `<button class="tv-pill-btn gold" data-tv="unlock">🔊 ${tx('unlock')}</button>`;
    return out;
  }
  const qMissing = () => `<div class="tv-card center"><h2>📖</h2><p>${tx('unknownQ')}</p></div>`;

  // ---------- screens ----------
  function pairingView() {
    const link = `${location.origin}/?cast=${st.code}`;
    let qr = '';
    try { qr = QR.svg(link, { dark: '#0b2340', label: link }); } catch (e) { qr = ''; }
    const status = st.conn === 'replaced' ? `<span class="tv-badge warn">${tx('replaced', 'ar')} · <span lang="en" dir="ltr">${tx('replaced', 'en')}</span></span>`
      : st.conn === 'open' ? `<span class="tv-badge ok">● ${tx('online', 'ar')} · <span lang="en" dir="ltr">${tx('online', 'en')}</span></span>`
        : `<span class="tv-badge">⟳ ${tx('connecting', 'ar')} · <span lang="en" dir="ltr">${tx('connecting', 'en')}</span></span>`;
    return `<div class="tv tv-pairing">
      <main class="tv-pair">
        <div class="tv-qr">${qr}</div>
        <div class="tv-pair-info">
          <div class="tv-pair-brand"><img src="icons/star.svg" alt=""><img class="tv-title-img" src="icons/title.svg" alt="نجوم الإيمان"></div>
          <h1 lang="ar" dir="rtl">${tx('castTitle', 'ar')}</h1>
          <p class="tv-pair-en" lang="en" dir="ltr">${tx('castTitle', 'en')}</p>
          <p class="tv-pair-how"><span lang="ar" dir="rtl">${tx('scan', 'ar')}</span> <b dir="ltr">${esc(location.host)}/</b> <span lang="ar" dir="rtl">${tx('enterCode', 'ar')}</span></p>
          <p class="tv-pair-how en" lang="en" dir="ltr">${tx('scan', 'en')} <b>${esc(location.host)}/</b> ${tx('enterCode', 'en')}</p>
          <div class="tv-code" dir="ltr" aria-label="${st.code}">${st.code.split('').map((c) => `<span>${c}</span>`).join('')}</div>
          <button class="tv-unlock ${st.soundReady ? 'on' : ''}" data-tv="unlock" id="tvUnlock">
            ${icon(st.soundReady ? 'check' : 'sound')} <span lang="ar">${tx(st.soundReady ? 'soundOn' : 'unlock', 'ar')}</span> · <span lang="en" dir="ltr">${tx(st.soundReady ? 'soundOn' : 'unlock', 'en')}</span>
          </button>
          <div class="tv-pair-status">${status}
            ${st.conn === 'replaced' ? `<button class="tv-pill-btn" data-tv="reconnect">${tx('reconnect', 'ar')} · ${tx('reconnect', 'en')}</button>` : ''}
            <button class="tv-pill-btn" data-tv="newcode">${tx('newCode', 'ar')} · <span lang="en" dir="ltr">${tx('newCode', 'en')}</span></button>
          </div>
          <p class="tv-pair-url" dir="ltr">${esc(location.host)}/tv</p>
        </div>
      </main>
    </div>`;
  }

  function lobbyView() {
    const s = st.state;
    const list = players();
    return frame(`
      <div class="tv-lobby">
        <div class="tv-brand"><img class="tv-emblem" src="icons/star.svg" alt="">
          <h1>${lang() === 'ar' ? `<img class="tv-title-img" src="icons/title.svg" alt="${t('title')}">` : t('title')}</h1>
          ${s.familyName ? `<p class="tv-family">${esc(s.familyName)}</p>` : `<p class="tv-family">${t('tagline')}</p>`}
        </div>
        ${list.length ? `<div class="tv-roster count-${list.length}">${list.map((p) => `
          <div class="tv-player" style="--player:${colourOf(p)}">
            <span class="tv-player-face">${face(p)}</span>
            <b>${name(p)}</b>
            <small>${starsOf(p.level)}</small>
          </div>`).join('')}</div>` : ''}
        <p class="tv-waiting"><span class="tv-dots"></span>${tx('waitingHost')}</p>
      </div>`, { cls: 'lobby', label: '', strip: false });
  }

  function roundIntroView() {
    const g = st.state.game;
    const round = g.round || {};
    const isFinal = g.r === or(g.totalRounds, 0) - 1;
    return frame(`
      <div class="tv-card center tv-intro">
        <div class="tv-rays"></div>
        <div class="tv-big-icon">${roundIcon(round.type)}</div>
        <p class="tv-kicker">${isFinal ? t('finalRound') : t('roundN', { n: (g.r | 0) + 1, total: num(or(g.totalRounds, 1)) })}</p>
        <h1>${t(`type_${round.type}`)}</h1>
        <p class="tv-rules">${t(g.pace === 'relaxed' && round.type === 'lightning' ? 'rules_tf_lightning' : `rules_${round.type}`)}</p>
        ${g.pace ? `<p class="tv-hint">⏱️ ${t(`pace_${g.pace}`)}</p>` : ''}
        ${round.type === 'challenge' && round.cat ? `<p class="tv-challenge-cat">${t('challengeCategory')}: <b>${round.cat === 'mixed' ? t('catMixed') : t(`cat_${round.cat}`)}</b></p>` : ''}
      </div>`, { strip: false });
  }

  function passView() {
    const g = st.state.game;
    const turn = g.turn || {};
    const p = playerById(turn.pid);
    const type = g.round ? g.round.type : '';
    const challenge = type === 'challenge';
    return frame(`
      <div class="tv-card center tv-spotlight ${turn.golden ? 'golden' : ''} ${challenge ? 'challenge' : ''}" style="--player:${colourOf(p)}">
        <div class="tv-rays"></div>
        <p class="tv-kicker">${tx('nextUp')}${g.round && g.round.totalTurns ? ` · ${t('questionN', { n: (g.t | 0) + 1, total: num(g.round.totalTurns) })}` : ''}</p>
        <div class="tv-spot-face">${face(p)}</div>
        <h1>${t('yourTurn', { name: name(p) })}</h1>
        <p class="tv-level">${p ? `${starsOf(p.level)} ${t(`level${p.level}`)}` : ''}</p>
        ${turn.golden ? `<p class="tv-golden">✨ ${t('goldenQuestion')} ✨</p>` : ''}
        ${turn.double ? `<p class="tv-golden"><bdi>×2</bdi> ${t('doubleArmed')}</p>` : ''}
        ${challenge ? `<p class="tv-hint">${t('chooseTier')}</p><div class="tv-tiers">${['my', 'up', 'super'].map((id) => `
          <div class="tv-tier tier-${id}"><b>${t(`tier_${id}`)}</b><small>${t(`tierInfo_${id}`)}</small></div>`).join('')}</div>
          <p class="tv-waiting"><span class="tv-dots"></span>${tx('tierWait')}</p>` : ''}
      </div>`, { active: p && p.id });
  }

  function boardView() {
    const g = st.state.game;
    const turn = g.turn || {};
    const p = playerById(turn.pid);
    const board = g.round && g.round.board;
    const cols = (board && board.cols) || [];
    // Tile points depend on the picker's level: own level 20, ±10 per level away (matches game.js tilePoints).
    const pts = (level) => Math.max(5, 20 + (level - (p ? p.level : 1)) * 10);
    return frame(`
      <h2 class="tv-board-title">${face(p)} ${t('pickTile', { name: name(p) })}</h2>
      <div class="tv-board" style="grid-template-columns: auto repeat(${cols.length}, 1fr)">
        <div></div>
        ${cols.map((c) => `<div class="tv-board-cat">${subjectIcon(c.cat)}<span>${t(`cat_${c.cat}`)}</span></div>`).join('')}
        ${[0, 1, 2].map((r) => `
          <div class="tv-board-level">${starsOf(r + 1)}</div>
          ${cols.map((c) => {
            const tile = (c.tiles || [])[r] || {};
            if (!tile.qid || tile.used) return `<div class="tv-tile done">${tile.used ? '✓' : ''}</div>`;
            return `<div class="tv-tile lvl-${num(tile.level)}">${num(pts(tile.level))}</div>`;
          }).join('')}`).join('')}
      </div>`, { active: p && p.id, cls: 'board' });
  }

  function optionCards(q, l, turn, reveal) {
    const rv = reveal;
    const cls = (value) => {
      if (!rv) return '';
      const isPick = String(rv.value) === String(value);
      const isRight = q.type === 'tf' ? String(q.answer) === String(value) : Number(value) === q.answer;
      if (isPick) return `chosen ${rv.correct ? 'right' : 'wrong'}`;
      if (rv.showAnswer && isRight) return 'right';
      return 'dim';
    };
    if (q.type === 'tf') {
      return `<div class="tv-options tf" dir="${dirOf(l)}" lang="${l}">
        <div class="tv-option opt-0 ${cls('true')}"><span class="tv-shape">✓</span><span>${tr(l, 'true')}</span></div>
        <div class="tv-option opt-1 ${cls('false')}"><span class="tv-shape">✗</span><span>${tr(l, 'false')}</span></div></div>`;
    }
    const order = Array.isArray(turn.order) ? turn.order : [0, 1, 2, 3];
    if (q.type === 'order') {
      const picked = (rv ? rv.value : turn.picked) || [];
      return `<div class="tv-order" dir="${dirOf(l)}" lang="${l}">
        <div class="tv-slots">${[0, 1, 2, 3].map((slot) => {
          const item = picked[slot];
          const c = rv ? (item === slot ? 'right' : 'wrong') : '';
          return `<div class="tv-slot ${item != null ? 'filled' : ''} ${c}"><span class="tv-slot-n">${slot + 1}</span><span>${item != null ? esc(q.items[l][item]) : ''}</span></div>`;
        }).join('')}</div>
        <div class="tv-options">${order.map((i, pos) => {
          const at = picked.indexOf(i);
          return `<div class="tv-option opt-${pos} ${at >= 0 ? 'placed' : ''}"><span class="tv-shape">${at >= 0 ? at + 1 : SHAPES[pos]}</span><span>${esc(q.items[l][i])}</span></div>`;
        }).join('')}</div></div>`;
    }
    const elim = turn.eliminated || [];
    return `<div class="tv-options" dir="${dirOf(l)}" lang="${l}">${order.map((i, pos) => `
      <div class="tv-option opt-${pos} ${elim.indexOf(i) >= 0 ? 'out' : ''} ${cls(i)}"><span class="tv-shape">${SHAPES[pos]}</span><span>${esc(q.options[l][i])}</span></div>`).join('')}</div>`;
  }

  function questionView() {
    const g = st.state.game;
    const turn = g.turn || {};
    const q = byId[turn.qid];
    const p = playerById(turn.stealer || turn.pid);
    if (!q) return frame(qMissing(), { active: p && p.id });
    const l = p && p.lang === 'en' ? 'en' : 'ar';
    const stealing = !!turn.stealer;
    let prompt;
    if (q.type === 'who') {
      const shown = Math.max(1, turn.cluesShown | 0);
      const worth = POINTS.who[shown - 1] * (turn.double ? 2 : 1) * (turn.golden ? 2 : 1);
      prompt = `<h2 class="tv-q">${tr(l, 'whoAmI')}</h2>
        <ol class="tv-clues">${q.clues[l].slice(0, shown).map((c, i) => `<li><span class="tv-clue-n">${i + 1}</span><span>${esc(c)}</span></li>`).join('')}</ol>
        ${!stealing && !turn.reveal ? `<p class="tv-worth">${tr(l, 'worth', { pts: worth })}</p>` : ''}`;
    } else {
      prompt = `<h2 class="tv-q">${esc(q.q[l])}</h2>`;
    }
    return frame(`
      ${turn.reveal ? '<div class="tv-timer-space"></div>' : timerBar()}
      <div class="tv-card tv-qcard ${turn.golden && !stealing ? 'golden' : ''}" dir="${dirOf(l)}" lang="${l}">
        <div class="tv-qhead">
          <span class="tv-tag">${face(p)} ${name(p)}${stealing ? ` · 🙋 ${tr(l, 'stealing')}` : ''}</span>
          <span class="tv-tag">${tr(l, `cat_${q.cat}`)}</span>
          ${turn.double && !stealing ? '<span class="tv-tag gold"><bdi>×2</bdi></span>' : ''}
          ${turn.tier ? `<span class="tv-tag gold">${tr(l, `tier_${turn.tier}`)}</span>` : ''}
          ${turn.golden && !stealing ? `<span class="tv-tag gold">✨ ${tr(l, 'golden')}</span>` : ''}
        </div>
        ${prompt}
      </div>
      ${optionCards(q, l, turn, turn.reveal)}`, { active: p && p.id, cls: 'question' });
  }

  function stealView() {
    const g = st.state.game;
    const turn = g.turn || {};
    const p = playerById(turn.pid);
    const res = turn.result || {};
    const others = players().filter((x) => !p || x.id !== p.id);
    return frame(`
      <div class="tv-card center tv-steal">
        <div class="tv-big-emoji">${res.timeout ? '⏰' : '😮'}</div>
        <h1>${res.timeout ? t('timeUp') : t('notQuite', { name: name(p) })}</h1>
        <p class="tv-steal-title">🙋 ${t('stealTitle', { pts: POINTS.steal })}</p>
        <div class="tv-faces">${others.map((o) => `<div class="tv-face-pill" style="--player:${colourOf(o)}">${face(o)}<span>${name(o)}</span></div>`).join('')}</div>
      </div>`);
  }

  function feedbackView() {
    const g = st.state.game;
    const turn = g.turn || {};
    const q = byId[turn.qid];
    const p = playerById(turn.pid);
    if (!q) return frame(qMissing());
    const res = turn.result || {};
    const steal = turn.steal;
    const stealer = steal && playerById(steal.pid);
    const active = stealer || p;
    const l = active && active.lang === 'en' ? 'en' : 'ar';
    const earned = turn.earned || {};
    let banner;
    let mood;
    if (res.correct) {
      mood = 'good';
      banner = `<div class="tv-big-emoji pop">${turn.golden ? '💛' : '🌟'}</div>
        <h1>${tr(l, 'correct', { name: name(p) })}</h1>
        <p class="tv-points pop">+${num(earned.points)}${earned.bonus ? ` <span class="tv-bonus">+${num(earned.bonus)} 🔥 ${tr(l, 'streakBonus')}</span>` : ''}</p>
        ${turn.golden ? `<p class="tv-golden">✨ ${tr(l, 'goldenWin')} ✨</p>` : ''}`;
    } else if (stealer) {
      mood = steal.correct ? 'good' : 'soft';
      banner = steal.correct
        ? `<div class="tv-big-emoji pop">🙋</div><h1>${tr(l, 'stealSuccess', { name: name(stealer) })}</h1><p class="tv-points pop">+${POINTS.steal}</p>`
        : `<div class="tv-big-emoji">🤲</div><h1>${tr(l, 'stealFail')}</h1>`;
    } else if (earned.partial) {
      mood = 'partial';
      banner = `<div class="tv-big-emoji pop">👍</div><h1>${tr(l, 'almost')}</h1><p class="tv-points">+${num(earned.points)}</p>`;
    } else {
      mood = 'soft';
      banner = `<div class="tv-big-emoji">${res.timeout ? '⏰' : '🤲'}</div><h1>${res.timeout ? tr(l, 'timeUp') : tr(l, 'niceTry')}</h1>`;
    }
    const answer = q.type === 'order'
      ? `<ol class="tv-order-answer">${q.items[l].map((it, i) => `<li class="${(res.value || [])[i] === i ? 'right' : ''}">${esc(it)}</li>`).join('')}</ol>`
      : `<b class="tv-answer">${esc(answerText(q, l))}</b>`;
    return frame(`
      <div class="tv-feedback">
        <div class="tv-card center tv-verdict ${mood}" dir="${dirOf(l)}" lang="${l}">${banner}</div>
        <div class="tv-card tv-know" dir="${dirOf(l)}" lang="${l}">
          <small>${tr(l, 'theAnswer')}</small>
          ${answer}
          <h3>💡 ${tr(l, 'didYouKnow')}</h3>
          <p>${esc(q.explain[l])}</p>
          <p class="tv-source">📖 ${esc(q.source[l])}</p>
        </div>
      </div>`);
  }

  function lightningView() {
    const g = st.state.game;
    const turn = g.turn || {};
    const p = playerById(turn.pid);
    const q = byId[turn.qid];
    if (!q) return frame(qMissing(), { active: p && p.id });
    const l = p && p.lang === 'en' ? 'en' : 'ar';
    return frame(`
      ${timerBar()}
      <div class="tv-card tv-qcard tv-bolt ${turn.flash === 'good' || turn.flash === 'bad' ? `flash-${turn.flash}` : ''}" dir="${dirOf(l)}" lang="${l}">
        <div class="tv-qhead">
          <span class="tv-tag">${face(p)} ${name(p)} · #${(Array.isArray(turn.log) ? turn.log.length : 0) + 1}</span>
          <span class="tv-tag">${tr(l, `cat_${q.cat}`)}</span>
        </div>
        <h2 class="tv-q big">${esc(q.q[l])}</h2>
      </div>
      <div class="tv-options tf" dir="${dirOf(l)}" lang="${l}">
        <div class="tv-option opt-0"><span class="tv-shape">✓</span><span>${tr(l, 'true')}</span></div>
        <div class="tv-option opt-1"><span class="tv-shape">✗</span><span>${tr(l, 'false')}</span></div>
      </div>
      <div class="tv-bolt-stats"><span class="good">✓ ${turn.right | 0}</span><span class="bad">✗ ${turn.wrong | 0}</span>${num(turn.run) >= 2 ? `<span class="hot">🔥 ${num(turn.run)}</span>` : ''}</div>`,
    { active: p && p.id, cls: 'lightning' });
  }

  function lightningEndView() {
    const g = st.state.game;
    const turn = g.turn || {};
    const p = playerById(turn.pid);
    const l = p && p.lang === 'en' ? 'en' : 'ar';
    const log = Array.isArray(turn.log) ? turn.log : [];
    return frame(`
      <div class="tv-card center">
        <div class="tv-big-emoji pop">⚡</div>
        <h1>${t('lightningDone', { name: name(p), n: turn.right | 0 })}</h1>
        <p class="tv-points pop">+${turn.points | 0}</p>
        <div class="tv-bolt-log" dir="${dirOf(l)}" lang="${l}">${log.slice(-8).map((e) => {
          const q = byId[e.qid];
          return q ? `<div class="tv-bolt-row ${e.correct ? 'right' : 'wrong'}"><span>${e.correct ? '✓' : '✗'}</span><span>${esc(q.q[l])}</span><b>${tr(l, q.answer ? 'true' : 'false')}</b></div>` : '';
        }).join('')}</div>
      </div>`);
  }

  function buzzView() {
    const s = st.state;
    const g = s.game;
    const turn = g.turn || {};
    const q = byId[turn.qid];
    if (!q) return frame(qMissing());
    const buzzed = turn.buzzed && playerById(turn.buzzed);
    const res = turn.result;
    const winner = res && res.pid && playerById(res.pid);
    const pLangs = [];
    players().forEach((p) => { if (pLangs.indexOf(p.lang) < 0) pLangs.push(p.lang); });
    const l = buzzed ? (buzzed.lang === 'en' ? 'en' : 'ar') : (pLangs.indexOf(lang()) >= 0 ? lang() : (pLangs[0] || lang()));
    const other = l === 'ar' ? 'en' : 'ar';
    const bilingual = pLangs.indexOf(other) >= 0;
    const elim = turn.eliminated || [];
    const order = Array.isArray(turn.order) ? turn.order : [0, 1, 2, 3];
    const out = turn.out || [];
    const optCls = (i) => (res ? (i === q.answer ? 'right' : elim.indexOf(i) >= 0 ? 'out' : 'dim') : elim.indexOf(i) >= 0 ? 'out' : '');
    const state = res ? 'reveal' : buzzed ? 'answering' : turn.unlocked ? 'retry' : 'waiting';
    return frame(`
      ${state === 'reveal' ? '<div class="tv-timer-space"></div>' : timerBar()}
      <div class="tv-card tv-qcard tv-buzz-card" dir="${dirOf(l)}" lang="${l}">
        <div class="tv-qhead">
          <span class="tv-tag">🛎️ ${tr(l, 'questionN', { n: (g.t | 0) + 1, total: num(or(g.round && g.round.totalTurns, 1)) })}</span>
          <span class="tv-tag">${starsOf(q.level)}</span>
          <span class="tv-tag">${tr(l, `cat_${q.cat}`)}</span>
        </div>
        ${buzzed && !res ? `<p class="tv-buzz-who" style="--player:${colourOf(buzzed)}">${face(buzzed)} ${tr(l, 'buzzAnswerNow', { name: name(buzzed) })}</p>` : ''}
        <h2 class="tv-q">${esc(q.q[l])}</h2>
        ${bilingual && state !== 'answering' ? `<p class="tv-q-alt" dir="${dirOf(other)}" lang="${other}">${esc(q.q[other])}</p>` : ''}
      </div>
      <div class="tv-options" dir="${dirOf(l)}" lang="${l}">${order.map((i, pos) => `
        <div class="tv-option opt-${pos} ${optCls(i)}"><span class="tv-shape">${SHAPES[pos]}</span><span>${esc(q.options[l][i])}</span></div>`).join('')}</div>
      ${res ? `<div class="tv-card center tv-buzz-result">
          ${winner ? `<h1>${face(winner)} ${t('buzzWin', { name: name(winner) })} <span class="tv-points">+${POINTS.buzz}</span></h1>` : `<h1>🤲 ${t('buzzNobody')}</h1>`}
          <p class="tv-explain" dir="${dirOf(l)}" lang="${l}">💡 ${esc(q.explain[l])}</p>
        </div>` : `
        <p class="tv-buzz-status">${state === 'answering' ? '' : turn.wrongFlash ? t('buzzAgain') : t('buzzTap')}</p>
        <div class="tv-pads count-${players().length}">${players().map((p) => {
          const ps = out.indexOf(p.id) >= 0 ? 'out' : buzzed && buzzed.id === p.id ? 'buzzed' : 'pending';
          return `<div class="tv-pad ${ps}" data-pid="${esc(p.id)}" style="--player:${colourOf(p)}">${face(p)}<b>${name(p)}</b><small class="tv-pad-note">${ps === 'out' ? '✗' : ps === 'buzzed' ? '🛎️' : ''}</small></div>`;
        }).join('')}</div>`}`, { active: (buzzed && buzzed.id) || (winner && winner.id), cls: 'buzz' });
  }

  function rankedRows(list) {
    return list.filter((r) => r && typeof r === 'object').map((r) => Object.assign(normPlayer(r), { score: r.score | 0 }));
  }
  function standings(rows, cls) {
    const top = Math.max.apply(null, [1].concat(rows.map((r) => r.score)));
    return `<div class="tv-bars ${cls || ''}">${rows.map((r, i) => `
      <div class="tv-bar-row" style="--player:${colourOf(r)}">
        <span class="tv-bar-name">${i === 0 && r.score > 0 ? '👑' : ''}${face(r)}${name(r)}</span>
        <div class="tv-bar"><div class="tv-bar-fill" style="width:${(r.score / top) * 100}%"></div></div>
        <b>${r.score}</b>
      </div>`).join('')}</div>`;
  }
  function fallbackRanked() {
    const g = st.state.game;
    return players().map((p) => Object.assign({}, p, { score: (g.scores && g.scores[p.id]) | 0 }))
      .sort((a, b) => b.score - a.score);
  }

  function roundEndView() {
    const g = st.state.game;
    const rows = g.roundEnd && Array.isArray(g.roundEnd.ranked) ? rankedRows(g.roundEnd.ranked) : fallbackRanked();
    return frame(`
      <div class="tv-card center tv-round-end">
        <div class="tv-big-emoji">📊</div>
        <h1>${t('roundOver', { n: (g.r | 0) + 1 })}</h1>
        ${standings(rows)}
      </div>`, { strip: false });
  }

  function starsView() {
    const g = st.state.game;
    const s = g.stars || {};
    const p = playerById(s.pid);
    const prizes = s.prizes || [{}, {}, {}];
    const done = s.picked != null;
    const prize = done ? prizes[s.picked] : null;
    return frame(`
      <div class="tv-card center tv-stars">
        <div class="tv-spot-face small">${face(p)}</div>
        <h1>${t('starsTitle', { name: name(p) })}</h1>
        <p class="tv-hint">${t('starsHint')}</p>
        <div class="tv-mystery">${prizes.map((_, i) => `
          <div class="tv-mstar ${s.picked === i ? 'picked' : done ? 'dim' : ''}"><img src="icons/star.svg" alt=""><span>${t(`star${i + 1}`)}</span></div>`).join('')}</div>
        ${prize && prize.id ? `<p class="tv-prize pop">${t(`prize_${prize.id}`, { name: name(p) })}</p>` : ''}
      </div>`, { active: p && p.id });
  }

  function finalView() {
    const g = st.state.game;
    const fin = g.final || {};
    const ranked = Array.isArray(fin.ranked) ? fin.ranked.filter((r) => r && typeof r === 'object') : null;
    const rows = ranked ? rankedRows(ranked).map((r, i) => Object.assign(r, { rank: num(ranked[i].rank) || i + 1 })) : fallbackRanked().map((r, i) => Object.assign(r, { rank: i + 1 }));
    const podium = [rows[1], rows[0], rows[2]].filter(Boolean);
    const medal = ['🥇', '🥈', '🥉'];
    const winners = rows.filter((r) => r.rank === 1);
    const unlocked = Array.isArray(fin.unlocked) ? fin.unlocked.filter((u) => u && u.player && (u.badges || []).length + (u.rankUp ? 1 : 0)) : [];
    return frame(`
      <div class="tv-final ${unlocked.length ? 'with-unlocks' : ''}">
        <div class="tv-final-main">
          ${rows.length && rows[0].score ? `<h1 class="tv-champ">${t(winners.length > 1 ? 'sharedWin' : 'champion')}</h1>
            <p class="tv-winners">${winners.map((r) => `${face(r)} ${name(r)}`).join(lang() === 'ar' ? ' و ' : ' & ')}</p>` : ''}
          <div class="tv-podium">${podium.map((r) => {
            const rank = Math.min(r.rank, 3);
            return `<div class="tv-podium-col rank-${rank}" style="--player:${colourOf(r)}">
              <div class="tv-podium-face">${face(r)}</div>
              <div class="tv-podium-name">${name(r)}</div>
              <div class="tv-podium-block"><span>${medal[rank - 1]}</span><b>${r.score}</b></div>
            </div>`;
          }).join('')}</div>
          ${rows.length > 3 ? standings(rows.slice(3), 'compact') : ''}
          <p class="tv-hint">${t('barakallah')}</p>
        </div>
        ${unlocked.length ? `<div class="tv-card tv-unlocks"><h3>🎖️ ${t('newBadges')}</h3>${unlocked.map((u) => {
          const pl = normPlayer(u.player);
          return `<div class="tv-unlock-row">${face(pl)}<div><b>${name(pl)}</b>
            ${u.rankUp ? `<div class="tv-rank-up">${t('rankUp', { rank: `${esc(u.rankUp.icon || '')} ${t(`rank_${u.rankUp.id}`)}` })}</div>` : ''}
            <div class="tv-badges">${(u.badges || []).map((b) => `<span class="tv-badge-chip">${badgeIcon(b)} ${b.cat ? t('badge_cat', { cat: t(`cat_${b.cat}`) }) : t(`badge_${b.id}`)}</span>`).join('')}</div>
          </div></div>`;
        }).join('')}</div>` : ''}
      </div>`, { cls: 'final', strip: false, label: `${icon('trophy')} ${t('leaderboard')}` });
  }

  function carView() {
    const g = st.state.game;
    const car = g.car || {};
    const c = car.cur || {};
    const q = byId[c.qid];
    if (!q) return frame(qMissing());
    const l = lang();
    const order = Array.isArray(c.order) ? c.order : [0, 1, 2, 3];
    let body;
    if (q.type === 'who') {
      body = `<h2 class="tv-q">${tr(l, 'whoAmI')}</h2><ol class="tv-clues">${q.clues[l].slice(0, c.revealed ? 3 : Math.max(1, c.cluesShown | 0)).map((x, i) => `<li><span class="tv-clue-n">${i + 1}</span><span>${esc(x)}</span></li>`).join('')}</ol>`;
    } else body = `<h2 class="tv-q">${esc(q.q[l])}</h2>`;
    let opts = '';
    if (q.type === 'tf') opts = optionCards(q, l, {}, c.revealed ? { value: String(q.answer), correct: true, showAnswer: true } : null);
    else if (q.type === 'mcq' || q.type === 'who') {
      opts = `<div class="tv-options" dir="${dirOf(l)}" lang="${l}">${order.map((i, pos) => `
        <div class="tv-option opt-${pos} ${c.revealed ? (i === q.answer ? 'right' : 'dim') : ''}"><span class="tv-shape">${SHAPES[pos]}</span><span>${esc(q.options[l][i])}</span></div>`).join('')}</div>`;
    } else if (q.type === 'order') {
      opts = c.revealed ? `<ol class="tv-order-answer" dir="${dirOf(l)}" lang="${l}">${q.items[l].map((x) => `<li class="right">${esc(x)}</li>`).join('')}</ol>`
        : `<div class="tv-options" dir="${dirOf(l)}" lang="${l}">${order.map((i, pos) => `<div class="tv-option opt-${pos}"><span class="tv-shape">${SHAPES[pos]}</span><span>${esc(q.items[l][i])}</span></div>`).join('')}</div>`;
    }
    const got = c.got || [];
    return frame(`
      <div class="tv-card tv-qcard" dir="${dirOf(l)}" lang="${l}">
        <div class="tv-qhead"><span class="tv-tag">${starsOf(q.level)}</span><span class="tv-tag">${tr(l, `cat_${q.cat}`)}</span></div>
        ${body}
      </div>
      ${opts}
      ${c.revealed ? `<div class="tv-card tv-car-reveal" dir="${dirOf(l)}" lang="${l}">
        <p><small>${tr(l, 'theAnswer')}</small> <b>${esc(answerText(q, l))}</b></p>
        <p class="tv-explain">💡 ${esc(q.explain[l])}</p>
        ${got.length ? `<div class="tv-faces"><span>${t('whoGotIt')}</span>${got.map((id) => playerById(id)).filter(Boolean).map((p) => `<div class="tv-face-pill" style="--player:${colourOf(p)}">${face(p)}<span>${name(p)}</span></div>`).join('')}</div>` : ''}
      </div>` : ''}`, { cls: 'car' });
  }

  function notEnoughView() {
    return frame(`<div class="tv-card center"><div class="tv-big-emoji">📖</div><h1>${t('notEnoughTitle')}</h1><p>${tx('checkHost')}</p></div>`, { label: '', strip: false });
  }

  const SCREENS = {
    roundIntro: roundIntroView, pass: passView, board: boardView, question: questionView, stealOffer: stealView,
    feedback: feedbackView, lightning: lightningView, lightningEnd: lightningEndView, buzz: buzzView,
    roundEnd: roundEndView, stars: starsView, final: finalView, unlocks: finalView, car: carView,
  };

  function currentView() {
    const s = st.state;
    if (!st.paired || st.forcePairing || st.conn === 'replaced') return { id: 'pairing', html: pairingView() };
    if (!s) return { id: 'lobby', html: frame(`<div class="tv-lobby"><p class="tv-waiting"><span class="tv-dots"></span>${tx('waitingHost')}</p></div>`, { cls: 'lobby', label: '', strip: false }) };
    if (s.screen === 'notEnough') return { id: 'notEnough', html: notEnoughView() };
    const view = s.game && has(SCREENS, s.screen) ? SCREENS[s.screen] : null;
    if (!view || has(LOBBY, s.screen)) return { id: 'lobby', html: lobbyView() };
    return { id: s.screen, html: view() };
  }

  // ---------- render ----------
  function render() {
    let v;
    try { v = currentView(); } catch (e) {
      console.error('TV render failed', e); // a malformed snapshot should not blank the TV
      v = { id: 'lobby', html: st.state ? lobbyView() : pairingView() };
    }
    const l = v.id === 'pairing' ? 'ar' : lang();
    document.documentElement.lang = l;
    document.documentElement.dir = dirOf(l);
    document.body.setAttribute('data-screen', v.id === 'pairing' || v.id === 'lobby' ? 'home' : v.id);
    document.body.setAttribute('data-tv', v.id);
    S.game = st.state && st.state.game;
    if (v.html === st.lastHtml) return;
    const focusedTv = document.activeElement && document.activeElement.getAttribute && document.activeElement.getAttribute('data-tv');
    st.lastHtml = v.html;
    app.innerHTML = v.html;
    const again = focusedTv && app.querySelector(`[data-tv="${focusedTv}"]`);
    if (again) again.focus();
    else if (v.id === 'pairing') { const b = document.getElementById('tvUnlock'); if (b) b.focus(); }
    countScores();
    tick();
  }

  // Count each score up (or down) from what this TV last showed.
  const reduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function countScores() {
    const els = app.querySelectorAll('[data-score]');
    Array.prototype.forEach.call(els, (el) => {
      const pid = el.getAttribute('data-score');
      const to = Number(el.textContent) || 0;
      const from = has(st.shown, pid) ? st.shown[pid] : to;
      st.shown[pid] = to;
      if (from === to) return;
      const chip = el.parentNode;
      chip.classList.add(to > from ? 'gain' : 'loss');
      const delta = document.createElement('span');
      delta.className = `tv-delta ${to > from ? 'up' : 'down'}`;
      delta.textContent = `${to > from ? '+' : '−'}${Math.abs(to - from)}`;
      chip.appendChild(delta);
      const t0 = performance.now();
      const dur = reduced() ? 1 : 900;
      el.textContent = from;
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  // Local 60fps timer bar and buzz head-start countdowns, anchored to when the last snapshot arrived.
  function tick() {
    const s = st.state;
    if (!s) return;
    const now = performance.now();
    const frozen = !!s.paused;
    const tm = s.timer;
    const fill = document.getElementById('tvTimerFill');
    if (tm && fill && tm.totalMs) {
      const left = Math.max(0, tm.leftMs - (frozen || tm.paused ? 0 : now - st.at));
      const k = Math.max(0, Math.min(1, left / tm.totalMs));
      fill.style.transform = `scaleX(${k})`;
      fill.className = `tv-timer-fill ${k < 0.25 ? 'low' : ''}`;
      const secs = document.getElementById('tvTimerSecs');
      if (secs) secs.textContent = Math.ceil(left / 1000);
    }
    const turn = s.game && s.game.turn;
    const locks = (turn && turn.buzzLocksMs) || {};
    const pads = app.querySelectorAll('.tv-pad');
    Array.prototype.forEach.call(pads, (pad) => {
      if (pad.classList.contains('out') || pad.classList.contains('buzzed')) return;
      const pid = pad.getAttribute('data-pid');
      const left = Math.max(0, (Number(locks[pid]) || 0) - (frozen ? 0 : now - st.at));
      const locked = left > 0;
      pad.classList.toggle('locked', locked);
      pad.classList.toggle('ready', !locked);
      const note = pad.querySelector('.tv-pad-note');
      const text = locked ? `🔒 ${(left / 1000).toFixed(1)}` : '🛎️';
      if (note && note.textContent !== text) note.textContent = text;
    });
  }
  function loop() {
    tick();
    requestAnimationFrame(loop);
  }

  // ---------- input ----------
  function onAction(target) {
    const el = target && target.closest ? target.closest('[data-tv]') : null;
    const what = el && el.getAttribute('data-tv');
    if (what === 'unlock') unlockAudio(true);
    else if (what === 'pair') { st.forcePairing = true; render(); }
    else if (what === 'newcode') rotate();
    else if (what === 'reconnect') { newCode(); resetStage(); connect(); }
  }

  function start() {
    initCode();
    loadVoices();
    if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => { loadVoices(); sendCaps(); };
    document.addEventListener('click', (e) => { unlockAudio(false); onAction(e.target); });
    document.addEventListener('keydown', (e) => {
      unlockAudio(false);
      // TV remotes: OK/Enter on the page body acts on the focused button, or unlocks sound on the pairing screen.
      if ((e.key === 'Enter' || e.keyCode === 13) && (!document.activeElement || document.activeElement === document.body)) {
        const b = document.getElementById('tvUnlock') || app.querySelector('[data-tv="unlock"]');
        if (b) { b.focus(); unlockAudio(true); }
      }
    });
    document.addEventListener('touchstart', () => unlockAudio(false), { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        keepAwake();
        if (!st.ws && st.conn !== 'replaced') { st.backoff = 1000; connect(); }
      }
    });
    keepAwake();
    connect();
    render();
    requestAnimationFrame(loop);
  }

  return { start, state: () => st, render, handle };
})();

TV.start();
