/* global S, Storage, FX, t, timer, ranked, buzzLockLeft, rankOf, playerColour */
// Cast to TV, host side. This phone stays in charge of the game and the family's data; the TV at /tv only shows
// what it is sent: small state snapshots plus sound, confetti and narration cues (protocol v1).
const CAST_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

const Cast = (() => {
  const KEY = { token: 'imanstars_cast_token', code: 'imanstars_cast_code', audio: 'imanstars_cast_audio' };
  const FATAL = { 4003: 'castLocked', 4004: 'castNoTv', 4010: 'castReplaced', 4029: 'castRateLimited' };
  // 'off' | 'connecting' (first join) | 'live' | 'reconnecting' (paired before, link dropped)
  let status = 'off';
  let ws = null;
  let code = null;
  let paired = false; // got a welcome for this code, so a drop should reconnect
  let tvConnected = false;
  let caps = {};
  let error = '';
  let audio = null;
  let seq = 0;
  let retry = 0;
  let retryTimer = null;
  let pingTimer = null;
  let syncQueued = false;
  let speakTimer = null;
  let speakDone = null;

  // sessionStorage may be missing (tests) or blocked (private mode): the cast then just won't survive a refresh.
  const load = (k) => { try { return sessionStorage.getItem(k); } catch { return null; } };
  const save = (k, v) => { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch { /* ignore */ } };
  const audioTarget = () => (audio ??= load(KEY.audio) === 'phone' ? 'phone' : 'tv');

  function token() {
    let tok = load(KEY.token);
    if (!/^[0-9a-f]{24}$/.test(tok || '')) {
      tok = [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, '0')).join('');
      save(KEY.token, tok);
    }
    return tok;
  }

  // Accepts "k7m4qx", "K7M-4QX" or a scanned link like https://iman-stars.com/?cast=K7M4QX.
  function normalize(input) {
    let s = String(input ?? '').trim();
    const link = s.match(/[?#&]cast=([^&#\s]*)/i);
    if (link) s = link[1];
    s = s.toUpperCase().replace(/[^A-Z0-9]/g, '');
    return s.length === 6 && [...s].every((c) => CAST_CHARS.includes(c)) ? s : null;
  }

  function send(msg) {
    if (ws?.readyState === 1) ws.send(JSON.stringify(msg));
  }

  // Update the TV buttons and the sheet in place: re-rendering mid-question would disturb the answer.
  function refreshUi() {
    document.body?.classList?.toggle('casting', status === 'live' || status === 'reconnecting');
    document.querySelectorAll('[data-action="openCast"]').forEach((el) => el.classList.toggle('on', status === 'live'));
    if (S.castSheetOpen) FX.refreshSheet();
  }

  function open() {
    clearTimeout(retryTimer);
    if (ws) {
      ws.onclose = null;
      ws.close();
    }
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    let sock;
    try {
      sock = new WebSocket(`${proto}//${location.host}/api/cast?role=host&code=${code}&token=${token()}`);
    } catch {
      return closed(1006);
    }
    ws = sock;
    sock.onmessage = (e) => {
      let msg;
      try { msg = JSON.parse(e.data); } catch { return; }
      if (ws === sock) onMessage(msg);
    };
    sock.onclose = (e) => { if (ws === sock) closed(e.code); };
  }

  function closed(closeCode) {
    ws = null;
    clearInterval(pingTimer);
    tvConnected = false;
    const fatal = FATAL[closeCode];
    // The TV went away mid-session: give it a few tries (a TV reload), then stop.
    if (fatal && !(closeCode === 4004 && paired && retry < 3)) return stop(fatal);
    if (status === 'off') return;
    if (!paired && retry >= 3) return stop('castFailed');
    status = paired ? 'reconnecting' : 'connecting';
    const wait = 1000 * 2 ** Math.min(retry++, 3); // 1s, 2s, 4s, then every 8s
    retryTimer = setTimeout(open, wait);
    refreshUi();
  }

  function onMessage(msg) {
    switch (msg.type) {
      case 'welcome': {
        const first = !paired;
        status = 'live';
        paired = true;
        retry = 0;
        error = '';
        tvConnected = !!msg.paired;
        save(KEY.code, code);
        clearInterval(pingTimer);
        pingTimer = setInterval(() => send({ type: 'ping' }), 25000);
        push();
        if (first) FX.toast(`📺 ${t('castConnected')}`);
        refreshUi();
        break;
      }
      case 'peer':
        if (msg.role !== 'tv') break;
        tvConnected = !!msg.connected;
        if (tvConnected) push();
        refreshUi();
        break;
      case 'unpaired':
        stop();
        FX.toast(`📺 ${t('castUnpaired')}`);
        break;
      case 'tv_caps':
        caps = { soundReady: !!msg.soundReady, hasEnVoice: msg.hasEnVoice, hasArVoice: msg.hasArVoice, width: msg.width, height: msg.height };
        refreshUi();
        break;
      case 'request_state':
        push();
        break;
      case 'speak_done':
        finishSpeak();
        break;
      default: // pong and anything newer than this phone
    }
  }

  function connect(input) {
    const next = normalize(input);
    if (!next) {
      error = 'castBadCode';
      refreshUi();
      return false;
    }
    if (next === code && status !== 'off') return true;
    if (status !== 'off') stop();
    code = next;
    paired = false;
    retry = 0;
    error = '';
    caps = {};
    status = 'connecting';
    if (typeof WebSocket === 'undefined') {
      stop('castFailed');
      return false;
    }
    open();
    refreshUi();
    return true;
  }

  function stop(errKey = '') {
    clearTimeout(retryTimer);
    clearInterval(pingTimer);
    cancelSpeak();
    if (ws) {
      ws.onclose = null;
      ws.close();
    }
    ws = null;
    status = 'off';
    code = null;
    paired = false;
    tvConnected = false;
    caps = {};
    error = errKey;
    save(KEY.code, null);
    refreshUi();
    if (errKey && !S.castSheetOpen) FX.toast(`📺 ${t(errKey)}`);
  }

  function disconnect() {
    send({ type: 'unpair' });
    stop();
  }

  // ---------- state snapshot ----------

  const TURN_KEYS = ['qid', 'pid', 'stealer', 'golden', 'double', 'tier', 'tile', 'order', 'cluesShown', 'eliminated', 'picked',
    'locked', 'reveal', 'result', 'earned', 'steal', 'log', 'right', 'wrong', 'run', 'done', 'flash', 'points', 'out', 'buzzed',
    'untimed', 'unlocked', 'wrongFlash'];
  const plain = (v) => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
  const brief = (p) => ({ id: p.id, name: p.name, avatar: p.avatar, colour: playerColour(p) });

  function gameState() {
    const g = S.game;
    if (!g) return null;
    const rd = g.rounds[g.r];
    const turn = rd?.turns?.[g.t];
    const out = {
      mode: g.mode, pace: g.pace, r: g.r, totalRounds: g.rounds.length,
      scores: { ...g.scores }, shown: { ...g.shown }, streak: { ...g.streak }, jokers: plain(g.jokers),
      round: rd ? {
        type: rd.type, cat: rd.cat || null, t: g.t, totalTurns: rd.turns.length,
        board: rd.board ? { cols: rd.board.cols.map((c) => ({ cat: c.cat, tiles: c.tiles.map((ti) => ({ level: ti.level, qid: ti.qid, used: !!ti.used })) })) } : null,
      } : null,
      turn: null,
      stars: g.stars ? { pid: g.stars.pid, prizes: plain(g.stars.prizes), picked: plain(g.stars.picked) } : null,
      car: g.car ? { level: g.car.level, n: g.car.n, cur: g.car.cur ? plain(g.car.cur) : null } : null,
    };
    if (turn) {
      out.turn = plain(Object.fromEntries(TURN_KEYS.map((k) => [k, turn[k]])));
      if (rd.type === 'buzz' && !turn.buzzed && !turn.result) {
        out.turn.buzzLocksMs = Object.fromEntries(S.players.map((p) => [p.id, buzzLockLeft(turn, p)]));
      }
    }
    if (S.screen === 'final') {
      out.final = {
        ranked: ranked().map((p) => ({ ...brief(p), score: p.score, rank: p.rank, correct: g.correct[p.id], answered: g.answered[p.id], stats: plain(g.stats[p.id]) })),
        unlocked: g.unlocked ? g.unlocked.map((u) => ({ player: brief(u.player), badges: plain(u.badges), rankUp: plain(u.rankUp) })) : null,
      };
    }
    if (S.screen === 'roundEnd') out.roundEnd = { ranked: ranked().map((p) => ({ ...brief(p), score: p.score, rank: p.rank })) };
    return out;
  }

  // Never sends the family code, review flags or notes: only what the TV draws.
  function snapshot() {
    return {
      type: 'state', v: 1, seq: ++seq, screen: S.screen, uiLang: S.settings.uiLang,
      familyName: Storage.family?.name || null,
      audioTarget: audioTarget(), soundEnabled: !!S.settings.sound, readAloud: !!S.settings.readAloud,
      paused: Boolean(S.flagging || S.castPaused),
      players: S.players.map((p) => ({ id: p.id, name: p.name, avatar: p.avatar, level: p.level, lang: p.lang, colour: playerColour(p), rank: rankOf(p.name) })),
      timer: timer ? {
        leftMs: Math.max(0, timer.pausedLeft != null ? timer.pausedLeft : timer.end - Date.now()),
        totalMs: timer.total, paused: timer.pausedLeft != null, withSeconds: S.screen === 'lightning' || S.screen === 'buzz',
      } : null,
      game: gameState(),
    };
  }

  function push() {
    if (status !== 'live') return;
    try {
      send(snapshot());
    } catch (err) {
      console.warn('cast: snapshot failed', err); // never let the TV break the game on this phone
    }
  }

  // Coalesces a render plus a timer start in the same tick into one snapshot.
  function syncState() {
    if (status !== 'live' || syncQueued) return;
    syncQueued = true;
    setTimeout(() => {
      syncQueued = false;
      push();
    }, 0);
  }

  // ---------- sound and narration ----------

  const soundOnTv = () => status === 'live' && tvConnected && audioTarget() === 'tv';
  // Arabic narration clips are on every TV; English needs a device voice, which many smart TVs lack.
  const speakOnTv = (lang) => soundOnTv() && (lang === 'ar' || caps.hasEnVoice === true);

  function cue(msg) {
    if (status === 'live') send({ type: 'cue', ...msg });
  }

  function cancelSpeak() {
    clearTimeout(speakTimer);
    speakTimer = null;
    speakDone = null;
  }

  function finishSpeak() {
    const done = speakDone;
    cancelSpeak();
    done?.();
  }

  // Beginners' clocks wait for onDone: the TV says speak_done, or a fallback makes sure nobody waits forever.
  function speak(q, lang, turn, onDone, opts) {
    cancelSpeak();
    cue({ kind: 'speak', qid: q.id, lang, turn: { order: turn?.order, cluesShown: turn?.cluesShown, eliminated: turn?.eliminated }, onlyClue: opts?.onlyClue ?? null });
    if (onDone) {
      speakDone = onDone;
      speakTimer = setTimeout(finishSpeak, caps.soundReady ? 6000 : 2500);
    }
  }

  function stopSpeak(triggerDone = false) {
    if (soundOnTv()) cue({ kind: 'stopSpeak' });
    if (triggerDone) finishSpeak();
    else cancelSpeak();
  }

  function setAudio(target) {
    if (target !== 'tv' && target !== 'phone') return;
    if (target === 'phone') stopSpeak();
    audio = target;
    save(KEY.audio, target);
    push();
    refreshUi();
  }

  // On boot: a scanned ?cast= code wins, otherwise rejoin the room this tab was in before a refresh.
  function boot(linkCode) {
    const next = linkCode ? normalize(linkCode) : load(KEY.code);
    if (linkCode && !next) error = 'castBadCode';
    if (next) connect(next);
  }

  // A phone that slept comes back: try right away instead of waiting out the backoff.
  document.addEventListener?.('visibilitychange', () => {
    if (!document.hidden && retryTimer && !ws && status !== 'off') {
      retry = 0;
      open();
    }
  });

  return {
    normalize,
    connect,
    disconnect,
    boot,
    syncState,
    soundOnTv,
    speakOnTv,
    speak,
    stopSpeak,
    setAudio,
    cue,
    isConnected: () => status === 'live',
    info: () => ({ status, code, error, tvConnected, caps: { ...caps }, audio: audioTarget() }),
  };
})();
