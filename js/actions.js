/* global S, VIEWS, Storage, Sound, FX, QUESTIONS, byId, QUICK_GAME, DEFAULT_SETTINGS, AVATARS, ROUND_ORDER */
// What every button does, keyboard shortcuts, and starting the app.

const ACTIONS = {
  go: (d) => go(d.to),

  toggleLang: () => {
    S.settings.uiLang = S.settings.uiLang === 'ar' ? 'en' : 'ar';
    saveProfiles();
    render();
  },
  toggleSound: () => {
    S.settings.sound = !S.settings.sound;
    Sound.setEnabled(S.settings.sound);
    saveProfiles();
    render();
  },

  setSetting: (d) => {
    const raw = d.value;
    const value = raw === 'true' ? true : raw === 'false' ? false : /^\d+$/.test(raw) ? Number(raw) : raw;
    S.settings[d.key] = value;
    if (d.key === 'sound') Sound.setEnabled(value);
    saveProfiles();
    render();
  },

  toggleRound: (d) => {
    const rounds = S.settings.rounds.includes(d.value)
      ? S.settings.rounds.filter((type) => type !== d.value)
      : [...S.settings.rounds, d.value];
    if (!rounds.length) return;
    S.settings.rounds = rounds;
    saveProfiles();
    render();
  },

  cycleAvatar: (d) => {
    const p = playerById(d.id);
    p.avatar = AVATARS[(AVATARS.indexOf(p.avatar) + 1) % AVATARS.length];
    saveProfiles();
    render();
  },
  setLevel: (d) => {
    playerById(d.id).level = Number(d.value);
    saveProfiles();
    render();
  },
  setPlayerLang: (d) => {
    playerById(d.id).lang = d.value;
    saveProfiles();
    render();
  },
  addPlayer: () => {
    const used = new Set(S.players.map((p) => p.avatar));
    const n = S.players.length + 1;
    S.players.push({
      id: uid(),
      name: t('playerN', { n }),
      avatar: AVATARS.find((a) => !used.has(a)) || AVATARS[0],
      level: 2,
      lang: S.settings.uiLang,
    });
    saveProfiles();
    render();
  },
  removePlayer: (d) => {
    S.players = S.players.filter((p) => p.id !== d.id);
    saveProfiles();
    render();
  },

  startGame: () => startGame(false, null),
  quickGame: () => startGame(false, QUICK_GAME),
  playUnverified: () => startGame(true, S.lastPreset),
  playAgain: () => (S.game?.mode === 'car' ? startCar() : startGame(S.lastAllowUnverified, S.lastPreset)),

  quit: () => {
    if (confirm(t('quitConfirm'))) {
      S.game = null;
      go('home');
    }
  },

  roundGo: () => {
    const type = curRound().type;
    if (type === 'wager') return go('wager');
    if (type === 'buzz') return startBuzz();
    go('pass');
  },

  toggleDouble: () => {
    const turn = curTurn();
    const jokers = S.game.jokers[turn.pid];
    if (turn.double) {
      turn.double = false;
      jokers.double = true;
    } else if (jokers.double) {
      turn.double = true;
      jokers.double = false;
      Sound.clue();
    }
    render();
  },
  ready: () => {
    Sound.turn();
    const type = curRound().type;
    if (type === 'board') return go('board');
    if (type === 'lightning') return startLightning();
    beginQuestion();
  },
  pickTile: (d) => {
    const turn = curTurn();
    const tile = curRound().board.cols[d.col].tiles[d.row];
    tile.used = true;
    turn.qid = tile.qid;
    turn.tile = { points: tilePoints(tile.level, playerById(turn.pid).level), level: tile.level };
    beginQuestion();
  },
  answer: (d) => answer(d.value),
  moreClue: () => {
    const turn = curTurn();
    turn.cluesShown++;
    Sound.clue();
    render();
    if (playerById(turn.pid).level === 1) readQuestion();
  },
  fifty: () => {
    const turn = curTurn();
    const q = byId[turn.qid];
    S.game.jokers[turn.pid].fifty = false;
    const wrong = shuffle(q.options.ar.map((_, i) => i).filter((i) => i !== q.answer));
    turn.eliminated = wrong.slice(0, 2);
    Sound.clue();
    render();
  },
  readAloud: () => readQuestion(),

  orderPick: (d) => {
    const turn = curTurn();
    const i = Number(d.value);
    const at = turn.picked.indexOf(i);
    if (at >= 0) turn.picked.splice(at, 1);
    else if (turn.picked.length < 4) turn.picked.push(i);
    render();
  },
  orderReset: () => {
    curTurn().picked = [];
    render();
  },
  orderCheck: () => {
    const turn = curTurn();
    if (turn.picked.length === 4) answer([...turn.picked]);
  },

  steal: (d) => {
    Sound.turn();
    beginQuestion(d.id);
  },
  noSteal: () => go('feedback'),
  nextTurn: () => nextTurn(),
  nextRound: () => nextRound(),

  lightning: (d) => lightningAnswer(d.value),
  buzzAnswer: (d) => buzzAnswer(d.value),

  openWheel: () => {
    S.game.wheel = { pid: wheelPlayer().id, angle: 0, spinning: false, result: null };
    go('wheel');
  },
  spin: () => spinWheel(),

  profile: (d) => {
    S.profileName = d.name;
    go('profile');
  },

  // ---------- flags & review ----------

  reviewFlagged: () => {
    S.reviewFilter = { ...S.reviewFilter, status: Object.keys(S.review.flags).length ? 'flagged' : 'all', limit: 40 };
    go('review');
  },
  flag: (d) => openFlag(d.id),
  flagReason: (d) => {
    const f = S.flagging;
    f.reasons = f.reasons.includes(d.value) ? f.reasons.filter((r) => r !== d.value) : [...f.reasons, d.value];
    FX.refreshSheet();
  },
  saveFlag: () => saveFlag(),
  unflag: () => removeFlag(S.flagging.qid),
  closeFlag: () => closeFlag(),
  toastUndo: () => {
    const el = document.getElementById('toast');
    el.undo?.();
    FX.hideToast();
  },
  resolveFlag: (d) => {
    delete S.review.flags[d.id];
    S.review.verified[d.id] ||= new Date().toISOString();
    saveReview();
    render();
  },
  moveLevel: (d) => {
    if (d.value === 'reset') delete S.review.levels[d.id];
    else {
      S.review.levels[d.id] = Number(d.value);
      if (S.review.levels[d.id] === byId[d.id].baseLevel) delete S.review.levels[d.id];
      delete S.review.flags[d.id];
    }
    applyLevelOverrides();
    saveReview();
    render();
  },
  retire: (d) => {
    S.review.retired[d.id] = new Date().toISOString();
    delete S.review.flags[d.id];
    saveReview();
    render();
  },
  unretire: (d) => {
    delete S.review.retired[d.id];
    saveReview();
    render();
  },
  toggleVerified: (d) => {
    if (S.review.verified[d.id]) delete S.review.verified[d.id];
    else S.review.verified[d.id] = new Date().toISOString();
    saveReview();
    render();
  },
  copyReport: async () => {
    const text = flagReport();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    FX.toast(`📋 ${t('copied')}`);
  },
  shareReport: async () => {
    try {
      await navigator.share({ title: t('title'), text: flagReport() });
    } catch {
      /* cancelled */
    }
  },
  filter: (d) => {
    S.reviewFilter[d.key] = d.value;
    S.reviewFilter.limit = 40;
    render();
  },
  moreReview: () => {
    S.reviewFilter.limit += 40;
    render();
  },

  clearHistory: async () => {
    if (!confirm(t('clearConfirm'))) return;
    S.history = await Storage.setHistory([]);
    render();
  },

  // ---------- data ----------

  syncNow: async () => {
    const ok = await Storage.sync();
    FX.toast(ok && Storage.online ? `☁️ ${t('syncedHint')}` : `📴 ${t('offlineHint')}`);
    render();
  },
  exportData: () => {
    const data = { app: 'iman-stars', version: 2, exportedAt: new Date().toISOString(), profiles: { players: S.players, settings: S.settings }, history: S.history, review: S.review };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `iman-stars-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },

  // ---------- family ----------

  copyCode: () => copyText(Storage.family.code, `📋 ${t('copied')}`),
  shareJoin: () => {
    const f = Storage.family;
    share(t('shareJoinText', { name: f.name, code: f.code }), joinLink(f.code));
  },
  inviteFamily: () => share(t('inviteText'), siteLink()),
  leaveFamily: async () => {
    await Storage.sync();
    const unsent = Storage.pendingCount ? `\n\n⚠️ ${t('leaveUnsent')}` : '';
    if (!confirm(t('leaveConfirm', { code: Storage.family.code }) + unsent)) return;
    Storage.leaveFamily();
    S.game = null;
    S.onboard = { ...S.onboard, name: '', code: '', joinCode: '', error: '', onboarding: false };
    go('welcome');
  },

  // ---------- first-time setup ----------

  onboardLang: (d) => {
    S.settings.uiLang = d.value;
    if (S.cfg.multiFamily) return go('familyChoice');
    // At home there's no family code: straight to choosing players.
    S.onboard.onboarding = true;
    go('players');
  },
  onboardSuggest: () => {
    S.onboard.code = suggestCode(S.settings.uiLang);
    S.onboard.error = '';
    render();
  },
  onboardPlayersDone: () => {
    saveProfiles();
    S.onboard.onboarding = false;
    if (S.onboard.created) return go('familyReady');
    go('home');
  },
  onboardFinish: () => {
    S.onboard.created = false;
    Sound.win();
    go('home');
    FX.burst();
  },
  install: async () => {
    const prompt = S.installPrompt;
    S.installPrompt = null;
    if (prompt) {
      prompt.prompt();
      await prompt.userChoice.catch(() => null);
    }
    render();
  },

  // ---------- car mode ----------

  carLevel: (d) => {
    S.carSetup.level = d.value;
    render();
  },
  startCar: () => startCar(),
  carClue: () => {
    S.game.car.cur.cluesShown++;
    Sound.clue();
    render();
  },
  carReveal: () => {
    S.game.car.cur.revealed = true;
    Sound.correct();
    render();
  },
  carGot: (d) => {
    const c = S.game.car.cur;
    c.got = c.got.includes(d.id) ? c.got.filter((id) => id !== d.id) : [...c.got, d.id];
    render();
  },
  carNext: () => {
    carAward();
    nextCarQuestion();
  },
  carFinish: () => {
    if (S.game.car.cur.revealed) carAward();
    go('final');
  },
};

// Merge a backup file into what's here: games and review marks are combined, players and settings replaced.
async function importBackup(file) {
  let data;
  try {
    data = JSON.parse(await file.text());
  } catch {
    data = null;
  }
  if (!data || data.app !== 'iman-stars' || !Array.isArray(data.history)) return FX.toast(`⚠️ ${t('importBad')}`);
  if (!confirm(t('importConfirm', { n: data.history.length }))) return;
  if (data.profiles?.players?.length) {
    S.players = data.profiles.players;
    S.settings = { ...DEFAULT_SETTINGS, ...data.profiles.settings };
    await Storage.save('profiles', { players: S.players, settings: S.settings });
  }
  const r = normalizeReview(data.review);
  for (const key of ['verified', 'flags', 'retired', 'levels']) S.review[key] = { ...S.review[key], ...r[key] };
  applyLevelOverrides();
  await Storage.save('review', S.review);
  const games = new Map([...S.history, ...data.history].map((g) => [g.id || g.date, g]));
  S.history = await Storage.setHistory([...games.values()].sort((a, b) => String(a.date).localeCompare(String(b.date))));
  FX.toast(`✓ ${t('importDone')}`);
  render();
}

// ---------- after each render ----------

const AFTER_RENDER = {
  question: () => afterQuestionRender(),

  buzz: () => {
    const turn = curTurn();
    // Wake the screen when the next locked buzzer opens.
    const locks = S.players.map((p) => buzzLockLeft(turn, p)).filter((ms) => ms > 0);
    if (locks.length && !turn.buzzed && !turn.result) {
      const qid = turn.qid;
      after(Math.min(...locks) + 30, () => {
        if (S.screen === 'buzz' && curTurn().qid === qid) render();
      });
    }
    const young = S.players.some((p) => p.level === 1);
    if (young && !turn.spoken) {
      turn.spoken = true;
      const q = byId[turn.qid];
      const lang = S.settings.uiLang;
      speak(`${q.q[lang]}. ${turn.order.map((i) => q.options[lang][i]).join('، ')}`, lang);
    }
  },

  // The champion reveal: third place, then second, a rising roll of chimes, then the winner.
  final: () => {
    const g = S.game;
    if (g.revealed) return;
    g.revealed = true;
    const shown = Date.now();
    if (!g.saved) {
      saveFinishedGame().then((unlocked) => {
        if (!unlocked?.length) return;
        after(Math.max(0, 4300 - (Date.now() - shown)), () => {
          const el = document.getElementById('unlocks');
          if (el) el.innerHTML = VIEWS.unlocks(unlocked);
          Sound.badge();
        });
      });
    }
    after(500, () => Sound.tick());
    after(1700, () => Sound.tick());
    after(1800, () => Sound.drumroll(1.3));
    after(3150, () => {
      Sound.win();
      FX.burst();
      FX.vibrate([50, 50, 120]);
    });
  },

  review: () => {
    if (S.focusSearch) {
      const el = app.querySelector('[data-input="search"]');
      el?.focus();
      el?.setSelectionRange(el.value.length, el.value.length);
      S.focusSearch = false;
    }
  },
};

// ---------- events ----------

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el || el.disabled) return;
  const action = ACTIONS[el.dataset.action];
  if (!action) return;
  if (!['answer', 'lightning', 'buzzAnswer', 'spin'].includes(el.dataset.action)) Sound.tap();
  action(el.dataset, el);
});

// Buzzers react on touch-down, not on release, so the fastest finger really wins.
document.addEventListener('pointerdown', (e) => {
  const pad = e.target.closest('[data-buzz]');
  if (pad && !pad.disabled) {
    e.preventDefault();
    buzz(pad.dataset.buzz);
  }
});

let searchTimer = null;
document.addEventListener('input', (e) => {
  const el = e.target;
  const kind = el.dataset.input;
  if (kind === 'name') {
    playerById(el.dataset.id).name = el.value;
    saveProfiles();
  }
  if (kind === 'bet') {
    S.game.bets[el.dataset.id] = Number(el.value);
    document.getElementById(`bet-${el.dataset.id}`).textContent = el.value;
  }
  if (kind === 'flagNote' && S.flagging) S.flagging.note = el.value;
  if (kind === 'obName') S.onboard.name = el.value;
  if (kind === 'obJoin') S.onboard.joinCode = el.value;
  if (kind === 'obCode') {
    S.onboard.code = el.value;
    const check = document.getElementById('codeCheck');
    if (check) check.innerHTML = codeCheck(el.value);
  }
  if (kind === 'search') {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      S.reviewFilter.search = el.value;
      S.reviewFilter.limit = 40;
      S.focusSearch = true;
      render();
    }, 250);
  }
});

document.addEventListener('change', (e) => {
  const kind = e.target.dataset.input;
  if (kind === 'filterCat') {
    S.reviewFilter.cat = e.target.value;
    S.reviewFilter.limit = 40;
    render();
  }
  if (kind === 'importFile' && e.target.files[0]) importBackup(e.target.files[0]);
});

document.addEventListener('submit', (e) => {
  const form = e.target.dataset.form;
  if (form === 'create' || form === 'join') {
    e.preventDefault();
    if (!S.onboard.busy) (form === 'create' ? createFamily : joinFamily)();
  }
});

// Keyboard: 1–4 answer, T/F in the lightning round, Esc closes the flag sheet.
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
    if (e.key === 'Escape' && S.flagging) closeFlag();
    return;
  }
  if (S.flagging) {
    if (e.key === 'Escape') closeFlag();
    return;
  }
  const n = Number(e.key);
  if (S.screen === 'lightning') {
    if (e.key === '1' || e.key.toLowerCase() === 't') lightningAnswer('true');
    if (e.key === '2' || e.key.toLowerCase() === 'f') lightningAnswer('false');
    return;
  }
  if ((S.screen === 'question' || S.screen === 'buzz') && n >= 1 && n <= 4) {
    const btn = app.querySelectorAll('.options .option')[n - 1];
    if (btn && !btn.disabled) btn.click();
  }
});

// The first tap anywhere wakes up audio on phones.
document.addEventListener('pointerdown', () => Sound.unlock(), { once: true });

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  S.installPrompt = e;
  if (S.screen === 'home') render();
});

Storage.onChange = () => {
  if (['home', 'settings', 'leaderboard'].includes(S.screen)) render();
};

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

// ---------- families ----------

async function copyText(text, done) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  FX.toast(done);
}

// The phone's share sheet where there is one (WhatsApp, Messages…), otherwise copy the link.
async function share(text, url) {
  if (navigator.share) {
    try {
      await navigator.share({ title: t('title'), text, url });
      return;
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
  }
  copyText(`${text}\n${url}`, `📋 ${t('linkCopied')}`);
}

async function createFamily() {
  const o = S.onboard;
  o.error = '';
  if (!o.name.trim()) o.error = 'name';
  else if (normCode(o.code).length < MIN_CODE) o.error = 'short';
  if (o.error) return render();
  o.busy = true;
  render();
  const result = await Storage.createFamily(o.code.trim(), o.name.trim());
  o.busy = false;
  if (result !== 'ok') {
    o.error = ['taken', 'short', 'slow'].includes(result) ? result : 'offline';
    return render();
  }
  // A brand-new family: fresh players and settings in the language they chose.
  S.players = defaultPlayers(S.settings.uiLang);
  S.settings = { ...DEFAULT_SETTINGS, uiLang: S.settings.uiLang };
  S.history = [];
  S.review = normalizeReview({});
  applyLevelOverrides();
  await Storage.save('profiles', { players: S.players, settings: S.settings });
  o.onboarding = true;
  o.created = true;
  Sound.reward();
  go('players');
}

async function joinFamily() {
  const o = S.onboard;
  o.error = '';
  if (normCode(o.joinCode).length < MIN_CODE) {
    o.error = 'notfound';
    return render();
  }
  o.busy = true;
  render();
  const found = await Storage.findFamily(o.joinCode.trim());
  o.busy = false;
  if (typeof found === 'string') {
    o.error = ['notfound', 'slow'].includes(found) ? found : 'offline';
    return render();
  }
  const lang = S.settings.uiLang;
  Storage.useFamily({ code: o.joinCode.trim(), name: found.name });
  S.game = null;
  const hadPlayers = await loadData(lang);
  o.joinCode = '';
  if (!hadPlayers) {
    o.onboarding = true;
    return go('players');
  }
  go('home');
  Sound.reward();
  FX.toast(`🏡 ${t('welcomeBack', { name: found.name })}`);
}

// A link like …#join=CODE (sent from another device) opens the join screen with the code filled in.
function takeJoinLink() {
  const m = location.hash.match(/^#join=(.+)$/);
  if (!m) return '';
  history.replaceState(null, '', location.pathname + location.search);
  try {
    return decodeURIComponent(m[1]);
  } catch {
    return m[1];
  }
}

// ---------- start ----------

// Loads this family's players, settings, games and review marks. Returns whether players were saved before.
async function loadData(lang = S.settings.uiLang) {
  const [profiles, history, review] = await Promise.all([
    Storage.load('profiles', {}),
    Storage.load('history', []),
    Storage.load('review', {}),
  ]);
  const saved = profiles?.settings || {};
  S.settings = { ...DEFAULT_SETTINGS, uiLang: lang, ...saved };
  // Games saved before the new rounds existed get them switched on once.
  if (saved.rounds && (!saved.v || saved.v < 2)) {
    S.settings.rounds = ROUND_ORDER.filter((r) => [...saved.rounds, 'order', 'lightning', 'buzz'].includes(r));
    S.settings.v = 2;
  }
  const hadPlayers = !!profiles?.players?.length;
  S.players = hadPlayers ? profiles.players : defaultPlayers(S.settings.uiLang);
  S.history = Array.isArray(history) ? history : [];
  S.review = normalizeReview(review);
  applyLevelOverrides();
  Sound.setEnabled(S.settings.sound);
  return hadPlayers;
}

async function init() {
  S.screen = 'loading';
  render();
  S.cfg = await Storage.config();
  const joinCode = takeJoinLink();
  if (S.cfg.multiFamily) {
    if (joinCode && !sameCode(joinCode, Storage.family?.code)) {
      S.onboard.joinCode = joinCode;
      return go('familyJoin');
    }
    if (!Storage.family?.code) return go('welcome');
  }
  const hadPlayers = await loadData();
  // The family this device remembered no longer exists: start again.
  if (S.cfg.multiFamily && Storage.needsFamily) {
    Storage.leaveFamily();
    return go('welcome');
  }
  if (!hadPlayers && !S.cfg.multiFamily) return go('welcome');
  go('home');
}

init();
