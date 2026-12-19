/* global S, VIEWS, Storage, Sound, FX, QUESTIONS, byId, QUICK_GAME, DEFAULT_SETTINGS, AVATARS, CHALLENGE_TIERS, migrateSettings, cleanPlayers, cleanHistory, Cast */
// What every button does, keyboard shortcuts, and starting the app.

const ACTIONS = {
  go: (d) => {
    const face = S.screen === 'portraits' && d.to === 'players' ? S.faceId : null;
    if (S.screen === 'players' && d.to === 'home') {
      if (!validRoster()) return;
      S.onboard.onboarding = false;
      saveProfiles();
    }
    if (S.onboard.busy) return;
    if (Storage.guest && d.to === 'home') S.onboard.carry = null;
    go(d.to);
    if (face) {
      [...app.querySelectorAll('[data-action="faces"]')].find(b => b.dataset.id === face)?.focus();
      saveProfiles();
    }
  },
  pauseGame: () => pauseGame(),
  resumeGame: () => resumeGame(),
  discardGame: () => discardGame(),

  toggleLang: () => {
    setUiLang(S.settings.uiLang === 'ar' ? 'en' : 'ar');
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
    if (d.key === 'uiLang') setUiLang(value);
    else S.settings[d.key] = value;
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

  about: () => {
    S.aboutFrom = S.screen;
    go('about');
  },
  launch: () => {
    if (readSnapshot() && !['learn','car'].includes(S.settings.mode) && !confirm(t('discardConfirm'))) return;
    switch (S.settings.mode) {
      case 'car': return go('carSetup');
      case 'learn': return go('study');
      case 'full': return ACTIONS.startGame();
      default: return ACTIONS.quickGame();
    }
  },
  chooseMode: ({ value }) => {
    S.settings.mode = value;
    saveProfiles();
    go('home');
  },
  editPlayer: ({ id }) => {
    S.editing = S.editing === id ? null : id;
    render();
  },
  faces: ({ id }) => {
    S.faceId = id;
    go('portraits');
  },
  pickFace: ({ value }) => {
    playerById(S.faceId).avatar = AVATARS[Number(value)];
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

  startGame: () => startGame(null),
  quickGame: () => startGame(QUICK_GAME),
  playAgain: () => (S.game?.mode === 'car' ? startCar() : startGame(S.lastPreset)),

  quit: () => {
    if (confirm(t('quitConfirm'))) {
      S.game = null;
      Storage.saveGame(null);
      go('home');
    }
  },

  roundGo: () => {
    const type = curRound().type;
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
    if (playerById(turn.pid).level === 1) readQuestion(null, { onlyClue: turn.cluesShown - 1 });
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
  readAloud: () => {
    if (typeof Narrator !== 'undefined' && Narrator.isPlaying()) return stopSpeaking(true);
    readQuestion();
  },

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
  buzzPass: () => buzzAnswer(null),
  buzzSkip: () => buzzReveal(),

  openStars: () => openStars(),
  pickStar: (d) => pickStar(Number(d.value)),
  chooseTier: (d) => {
    const turn = curTurn();
    if (turn.tier || !CHALLENGE_TIERS[d.value]) return; // first tap wins
    turn.tier = d.value;
    Sound.turn();
    beginQuestion();
  },

  profile: (d) => {
    S.profileFrom = S.screen;
    S.profileName = d.name;
    go('profile');
  },

  // ---------- flags & review ----------

  reviewFlagged: () => {
    S.reviewFilter = { ...S.reviewFilter, status: Object.keys(S.review.flags).length ? 'flagged' : 'all', limit: 40 };
    go('review');
  },
  flag: (d, el) => openFlag(d.id, d.lang || el?.closest('[lang]')?.lang),
  flagReason: (d) => {
    const f = S.flagging;
    f.reasons = f.reasons.includes(d.value) ? f.reasons.filter((r) => r !== d.value) : [...f.reasons, d.value];
    FX.refreshSheet();
  },
  flagSend: (d) => {
    S.flagging[d.value] = !S.flagging[d.value];
    FX.refreshSheet();
  },
  saveFlag: () => saveFlag(),
  unflag: () => removeFlag(S.flagging.qid),
  closeFlag: () => closeFlag(),

  // ---------- cast to TV ----------

  openCast: () => {
    if (typeof Cast === 'undefined') return;
    if (S.flagging) closeFlag();
    S.castSheetOpen = S.castPaused = true;
    pauseTimer();
    FX.openSheet();
  },
  closeCast: () => closeCast(),
  castConnect: () => Cast.connect(S.castCode),
  castDisconnect: () => Cast.disconnect(),
  castAudio: (d) => Cast.setAudio(d.value),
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
  copyCorrection: () => copyText(correction(S.flagging), t('copyUnsent')),
  copyReport: () => copyText(flagReport(), t('copyUnsent')),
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
    const data = { app: 'iman-stars', version: 3, exportedAt: new Date().toISOString(), profiles: { players: S.players, settings: S.settings }, history: S.history, review: S.review };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `iman-stars-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },

  // ---------- family ----------

  copyCode: () => copyText(Storage.family.code, `📋 ${t('copied')}`),
  copyObCode: () => copyText(S.onboard.code, `📋 ${t('copied')}`),
  // Private: the link carries the family code and opens this family's data. Warn before sending.
  shareJoin: () => {
    const f = Storage.family;
    if (!confirm(t('addDeviceWarn'))) return;
    share(t('shareJoinText', { name: f.name }), joinLink(f.code));
  },
  revealCode: () => {
    S.codeShown = !S.codeShown;
    render();
    if (S.codeShown) after(20000, () => { S.codeShown = false; render(); });
  },
  inviteFamily: () => share(t('inviteText'), siteLink()),
  leaveFamily: async () => {
    await Storage.sync();
    const unsent = Storage.pendingCount ? `\n\n⚠️ ${t('leaveUnsent')}` : '';
    if (!confirm(t('leaveConfirm') + unsent)) return;
    Storage.leaveFamily();
    resetFamily();
  },

  // ---------- guests ----------

  // Play straight away: no game or family data is sent until they choose to save (anonymous question reports aside).
  playGuest: async () => {
    const { uiLang: lang, sound } = S.settings;
    Storage.startGuest();
    S.game = null;
    const previous = await loadData(lang);
    if (previous) return go('home');
    S.players = guestPlayers(lang);
    S.settings.sound = sound;
    Sound.setEnabled(sound);
    S.settings.uiLang = lang;
    S.onboard.onboarding = true;
    go('players');
  },
  // Carry the guests (and the game just finished, if any) into a family or this home's household.
  saveGuest: async () => {
    const games = Storage.guestData('history', []);
    const players = S.players.map(({ id, name, avatar, level, lang, colour }) => ({ id, name, avatar, level, lang, colour }));
    const carry = { players, settings: S.settings, game: cleanHistory(games).at(-1) };
    if (!S.cfg.multiFamily) {
      if (!confirm(t('saveHomeConfirm'))) return;
      const data = await Storage.destination('');
      if (!data) return FX.toast(t('obErr_offline'));
      if (!confirmNames(carry, data)) return;
      Storage.endGuest();
      S.game = null;
      return finishCarry(carry, await loadData(S.settings.uiLang));
    }
    S.onboard = { ...S.onboard, carry, error: '', code: S.onboard.code || suggestCode() };
    go('familyChoice');
  },
  clearGuest: () => {
    if (!confirm(t('clearGuestConfirm'))) return;
    Storage.clearGuest();
    Storage.endGuest();
    S.game = null;
    S.onboard.carry = null;
    S.players = [];
    S.history = [];
    S.review = normalizeReview({});
    init();
  },

  // ---------- first-time setup ----------

  onboardLang: (d) => {
    S.settings.uiLang = d.value;
    if (!S.onboard.code) S.onboard.code = suggestCode();
    if (S.cfg.multiFamily) return go('familyChoice');
    S.players = defaultPlayers(d.value);
    S.onboard.onboarding = true;
    go('players');
  },
  onboardSuggest: () => {
    S.onboard.code = suggestCode();
    S.onboard.error = '';
    render();
  },
  onboardPlayersDone: () => {
    if (!validRoster()) return;
    const guestStart = S.onboard.onboarding && Storage.guest;
    saveProfiles();
    S.onboard.onboarding = false;
    if (guestStart) {
      startGame(QUICK_GAME);
      if (S.screen === 'pass' && curRound().type === 'mcq') beginQuestion();
      return;
    }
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

  studyLevel: ({ value }) => {
    S.study = { ...S.study, level: value };
    render();
  },
  startLearning: () => startLearning(),
  practise: () => startLearning(S.profileName),
  readingNext: ({ value }) => finishReading(value === 'yes'),
  readCard: () => {
    if (typeof Narrator !== 'undefined' && Narrator.isPlaying()) return stopSpeaking(true);
    const c = S.game.car.cur;
    speakQuestion(byId[c.qid], S.game.lang, { ...c, eliminated: [] });
  },
  translateCard: () => {
    S.game.lang = S.game.lang === 'ar' ? 'en' : 'ar';
    stopSpeaking();
    render();
  },

  // ---------- car mode ----------

  carLevel: (d) => {
    S.carSetup.level = d.value;
    render();
  },
  startCar: () => { if (!readSnapshot() || confirm(t('discardConfirm'))) startCar(); },
  carClue: () => {
    S.game.car.cur.cluesShown++;
    Sound.clue();
    render();
  },
  carReveal: () => {
    S.game.car.cur.revealed = true;
    if (S.game.mode === 'car') Sound.correct();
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
  const players = cleanPlayers(data.profiles?.players);
  if (players.length) {
    S.players = players;
    S.settings = { ...DEFAULT_SETTINGS, ...migrateSettings(data.profiles.settings) };
    await Storage.save('profiles', { players: S.players, settings: S.settings });
  }
  const r = normalizeReview(data.review);
  for (const key of ['verified', 'flags', 'retired', 'levels']) S.review[key] = { ...S.review[key], ...r[key] };
  applyLevelOverrides();
  await Storage.save('review', S.review);
  const games = new Map([...S.history, ...cleanHistory(data.history)].map((g) => [g.id || g.date, g]));
  S.history = await Storage.setHistory([...games.values()].sort((a, b) => String(a.date).localeCompare(String(b.date))));
  FX.toast(`✓ ${t('importDone')}`);
  render();
}

// ---------- after each render ----------

const AFTER_RENDER = {
  pass: () => {
    const turn = curTurn();
    const p = turn && playerById(turn.pid);
    if (p?.lang === 'ar' && S.settings.readAloud && typeof Narrator !== 'undefined' && byId[turn.qid]) {
      Narrator.prefetch(byId[turn.qid], turn);
    }
  },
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
      const lang = langsInPlay()[0] || S.settings.uiLang;
      speakQuestion(q, lang, turn);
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
        if (!unlocked?.length || g !== S.game || S.screen !== 'final') return;
        after(FX.reduced ? 0 : Math.max(0, 4300 - (Date.now() - shown)), () => {
          const el = document.getElementById('unlocks');
          if (el) el.innerHTML = VIEWS.unlocks(unlocked);
          Sound.badge();
          if (typeof Cast !== 'undefined') Cast.syncState();
        });
      });
    }
    if (FX.reduced) return;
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

function validRoster() {
  const names = new Set();
  for (const [i, player] of S.players.entries()) {
    const name = player.name.trim().normalize().toLowerCase();
    if (!name || names.has(name)) {
      document.getElementById('roster-error').textContent = t('invalidRoster');
      app.querySelectorAll('[data-input="name"]')[i].focus();
      return false;
    }
    names.add(name);
  }
  for (const player of S.players) player.name = player.name.trim();
  return true;
}

// ---------- events ----------

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el || el.disabled) return;
  // Buzz answers fire on pointer-down; only keyboard activation (detail 0) arrives here.
  if (el.dataset.action === 'buzzAnswer' && e.detail) return;
  const action = ACTIONS[el.dataset.action];
  if (!action) return;
  if (!['answer', 'lightning', 'buzzAnswer', 'pickStar'].includes(el.dataset.action)) Sound.tap();
  action(el.dataset, el);
});

// Buzzers react on touch-down, not on release, so the fastest finger really wins.
// Answers also go on press, so the release of a buzz never lands on a freshly mounted answer.
document.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  const pad = e.target.closest('[data-buzz]');
  if (pad && !pad.disabled) {
    e.preventDefault();
    buzz(pad.dataset.buzz);
    return;
  }
  const opt = e.target.closest('[data-action="buzzAnswer"]');
  if (opt && !opt.disabled) {
    e.preventDefault();
    buzzAnswer(opt.dataset.value);
  }
});
// Enter/Space on a focused pad (keyboard clicks have detail 0).
document.addEventListener('click', (e) => {
  const pad = e.target.closest('[data-buzz]');
  if (pad && !pad.disabled && !e.detail) buzz(pad.dataset.buzz);
});

let searchTimer = null;
document.addEventListener('input', (e) => {
  const el = e.target;
  const kind = el.dataset.input;
  if (kind === 'name') {
    playerById(el.dataset.id).name = el.value;
    document.getElementById('roster-error').textContent = '';
  }
  if (kind === 'flagNote' && S.flagging) S.flagging.note = el.value;
  if (kind === 'castCode') {
    el.value = el.value.toUpperCase();
    S.castCode = el.value;
  }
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
  if (kind === 'studyCat') S.study = { ...S.study, cat: e.target.value };
  if (kind === 'filterCat') {
    S.reviewFilter.cat = e.target.value;
    S.reviewFilter.limit = 40;
    render();
  }
  if (kind === 'importFile' && e.target.files[0]) importBackup(e.target.files[0]);
});

document.addEventListener('submit', (e) => {
  const form = e.target.dataset.form;
  if (form === 'cast') {
    e.preventDefault();
    ACTIONS.castConnect();
    return;
  }
  if (form === 'delete') {
    e.preventDefault();
    deleteFamily(e.target);
    return;
  }
  if (form === 'create' || form === 'join') {
    e.preventDefault();
    if (!S.onboard.busy) (form === 'create' ? createFamily : joinFamily)();
  }
});

// Keyboard: 1–4 answer, T/F in the lightning round, Esc closes the flag or cast sheet.
const closeSheets = () => (S.castSheetOpen ? closeCast() : closeFlag());
document.addEventListener('keydown', (e) => {
  const sheetOpen = S.flagging || S.castSheetOpen;
  if (sheetOpen && e.key === 'Tab') {
    const nodes = document.querySelectorAll('#sheet button:not(:disabled), #sheet input, #sheet textarea, #sheet summary');
    const visible = [...nodes].filter(node => node.getClientRects().length);
    if (e.target === (e.shiftKey ? visible[0] : visible.at(-1))) {
      e.preventDefault();
      (e.shiftKey ? visible.at(-1) : visible[0])?.focus();
    }
    return;
  }
  if (e.target.matches('tr.clickable') && ['Enter', ' '].includes(e.key)) {
    e.preventDefault();
    e.target.click();
    return;
  }
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
    if (e.key === 'Escape' && sheetOpen) closeSheets();
    return;
  }
  if (sheetOpen) {
    if (e.key === 'Escape') closeSheets();
    return;
  }
  const n = Number(e.key);
  if (S.screen === 'lightning') {
    if (e.repeat) return;
    if (e.key === '1' || e.key.toLowerCase() === 't') lightningAnswer('true');
    if (e.key === '2' || e.key.toLowerCase() === 'f') lightningAnswer('false');
    return;
  }
  if (!e.repeat && (S.screen === 'question' || S.screen === 'buzz') && n >= 1 && n <= 4) {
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

// A revealed family code hides again when the window loses focus.
window.addEventListener('blur', () => {
  if (S.codeShown) {
    S.codeShown = false;
    render();
  }
});

// Interruptions: pause when the app is hidden, and save the exact time left if the page goes away.
document.addEventListener('visibilitychange', () => {
  if (document.hidden && PLAY_SCREENS.includes(S.screen) && !S.flagging) pauseGame();
});
window.addEventListener('pagehide', () => checkpoint());
window.addEventListener('resize', buzzNeedsScroll);
document.fonts?.addEventListener('loadingdone', buzzNeedsScroll);

Storage.onChange = () => {
  if (Storage.needsFamily && !Storage.family && S.screen !== 'loading' && !Storage.guest) {
    resetFamily();
    return;
  }
  if (['home', 'settings', 'leaderboard'].includes(S.screen)) render();
};

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  // Fixed or new questions: look for a new version when the app comes back into view and every hour,
  // then reload at the home screen (never mid-game) once the new version has taken over.
  const checkUpdate = () => navigator.serviceWorker.getRegistration().then((r) => r?.update()).catch(() => {});
  document.addEventListener('visibilitychange', () => { if (!document.hidden) checkUpdate(); });
  setInterval(checkUpdate, 60 * 60 * 1000);
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController) return; // first install, nothing old is on screen
    S.updateReady = true;
    if (S.screen === 'home' && !S.flagging) location.reload();
  });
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
    const copied = document.execCommand('copy');
    ta.remove();
    if (!copied) return FX.toast(t('copyFailed'));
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

function resetFamily() {
  S.game = null;
  S.players = [];
  S.history = [];
  S.review = normalizeReview({});
  applyLevelOverrides();
  S.settings = { ...DEFAULT_SETTINGS, uiLang: S.settings.uiLang };
  S.onboard = { name:'', code:'', joinCode:'', error:'', busy:false, onboarding:false };
  S.reviewFilter = { level:'all', status:'all', cat:'all', search:'', limit:40 };
  FX.hideToast();
  go('welcome');
}

async function deleteFamily(form) {
  if (!S.cfg.multiFamily || !Storage.family?.code || form.inert) return;
  const code = form.elements.confirmation.value;
  form.reset();
  if (!sameCode(code, Storage.family.code)) return FX.toast(t('wrongCode'));
  if (!confirm(t('deleteScope'))) return;
  form.inert = true;
  if (!(await Storage.deleteFamily(code))) {
    form.inert = false;
    return FX.toast(t('deleteRetry'));
  }
  resetFamily();
  FX.toast(t('deleted'));
}

async function createFamily() {
  const o = S.onboard;
  o.error = '';
  if (!o.name.trim()) o.error = 'name';
  else o.error = codeProblem(o.code);
  if (o.error) return render();
  o.busy = true;
  render();
  const result = await Storage.createFamily(o.code.trim(), o.name.trim());
  o.busy = false;
  if (result !== 'ok') {
    o.error = ['taken', 'short', 'weak', 'slow'].includes(result) ? result : 'offline';
    return render();
  }
  // A brand-new family: fresh players and settings in the language they chose, or the guests they played as.
  const carry = o.carry;
  o.carry = null;
  S.players = carry ? carry.players : defaultPlayers(S.settings.uiLang);
  S.settings = carry ? carry.settings : { ...DEFAULT_SETTINGS, uiLang: S.settings.uiLang };
  S.history = [];
  S.review = normalizeReview({});
  applyLevelOverrides();
  await Storage.save('profiles', { players: S.players, settings: S.settings });
  if (carry?.game) S.history = cleanHistory(await Storage.addGame(carry.game));
  if (carry && !Storage.pendingCount && !Storage.temporary) Storage.clearGuest();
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
  const code = o.joinCode.trim();
  const found = await Storage.findFamily(code);
  o.busy = false;
  if (typeof found === 'string') {
    o.error = ['notfound', 'slow'].includes(found) ? found : 'offline';
    return render();
  }
  const lang = S.settings.uiLang;
  const carry = o.carry;
  if (carry && !confirm(t('saveJoinConfirm', { name: found.name || '—' }))) return render();
  o.busy = true;
  const data = await Storage.destination(code);
  o.busy = false;
  if (!data) {
    o.error = 'offline';
    return render();
  }
  if (carry && !confirmNames(carry, data)) return render();
  if (Storage.pendingCount && !confirm(t('leaveUnsent'))) return render();
  o.carry = null;
  Storage.useFamily({ code, name: found.name });
  Storage.cacheDestination(data);
  S.game = null;
  const hadPlayers = applyData(data.profiles, data.history, data.review, lang);
  o.joinCode = '';
  if (carry) return finishCarry(carry, hadPlayers);
  if (!hadPlayers) {
    o.onboarding = true;
    return go('players');
  }
  go('home');
  Sound.reward();
  FX.toast(`🏡 ${t('welcomeBack', { name: found.name })}`);
}

// Adds the guest game to the family or household just loaded, without replacing its roster.
// Badges group by name, so same-named players are only merged when the family agrees.
function confirmNames(carry, data) {
  if (!carry.game) return true;
  const known = new Set([...(data.profiles.players || []), ...data.history.flatMap(g => g.players || [])].map(p => p.name.trim()));
  const same = carry.game.players.map(p => p.name).filter(name => known.has(name));
  return !same.length || confirm(t('saveSameNames', { names: same.join(S.settings.uiLang === 'ar' ? '، ' : ', ') }));
}

async function finishCarry(carry, hadPlayers) {
  if (!hadPlayers) {
    S.players = carry.players;
    S.settings = carry.settings;
    await Storage.save('profiles', { players: S.players, settings: S.settings });
  }
  if (carry.game) S.history = cleanHistory(await Storage.addGame(carry.game));
  if (!Storage.pendingCount && !Storage.temporary) Storage.clearGuest();
  S.onboard.onboarding = !hadPlayers;
  go(hadPlayers ? 'home' : 'players');
  Sound.reward();
  FX.toast(Storage.pendingCount ? t('pendingHint') : t('savedGuest'));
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

function closeCast() {
  if (!S.castSheetOpen) return;
  S.castSheetOpen = S.castPaused = false;
  FX.closeSheet();
  resumeTimer();
}

// A TV's QR code opens …/?cast=CODE (or #cast=CODE): pair with that TV straight away.
function takeCastLink() {
  const re = /([?&#])cast=([^&#]*)&?/;
  const m = location.search.match(re) || location.hash.match(re);
  if (!m) return '';
  const strip = (s) => s.replace(re, '$1').replace(/[?&#]$/, '');
  history.replaceState(null, '', location.pathname + strip(location.search) + strip(location.hash));
  return m[2];
}

// ---------- start ----------

// Loads this family's players, settings, games and review marks. Returns whether players were saved before.
async function loadData(lang = S.settings.uiLang) {
  const [profiles, history, review] = await Promise.all([
    Storage.load('profiles', {}),
    Storage.load('history', []),
    Storage.load('review', {}),
  ]);
  return applyData(profiles, history, review, lang);
}

function applyData(profiles, history, review, lang) {
  const saved = profiles?.settings || {};
  S.settings = { ...DEFAULT_SETTINGS, uiLang: lang, ...migrateSettings(saved) };
  const players = cleanPlayers(profiles?.players);
  const hadPlayers = players.length > 0;
  S.players = hadPlayers ? players : (Storage.guest ? guestPlayers : defaultPlayers)(S.settings.uiLang);
  S.history = cleanHistory(history);
  S.review = normalizeReview(review);
  applyLevelOverrides();
  Sound.setEnabled(S.settings.sound);
  return hadPlayers;
}

async function init() {
  S.screen = 'loading';
  render();
  await checkPublisherBank();
  S.cfg = await Storage.config();
  const joinCode = takeJoinLink();
  if (typeof Cast !== 'undefined') Cast.boot(takeCastLink());
  if (S.cfg.multiFamily) {
    if (joinCode && !sameCode(joinCode, Storage.family?.code)) {
      if (Storage.guest || Storage.family?.code) await loadData();
      S.onboard.joinCode = joinCode;
      return go('familyJoin');
    }
    if (!Storage.family?.code && !Storage.guest) return go('welcome');
  }
  const hadPlayers = await loadData();
  if (Storage.guest) return go('home');
  // The family this device remembered no longer exists: start again.
  if (S.cfg.multiFamily && Storage.needsFamily) {
    Storage.leaveFamily();
    return resetFamily();
  }
  if (!hadPlayers && !S.cfg.multiFamily) return go('welcome');
  go('home');
}

init();
