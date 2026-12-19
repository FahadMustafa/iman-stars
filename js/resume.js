// Pause and resume: a versioned snapshot of the running game in this browser, per guest/household/family
// (Storage namespaces it). Data only: no functions, DOM, codes or absolute timer deadlines.
// Private practice leaves an existing family game intact.
const SNAP_V = 1;
const PLAY_SCREENS = ['roundIntro', 'pass', 'board', 'question', 'stealOffer', 'feedback', 'lightning', 'lightningEnd', 'buzz', 'roundEnd', 'stars', 'car'];

Object.assign(I18N.ar, {
  temporaryGame: 'تعذّر الحفظ في المتصفح. ستفقدون اللعبة عند تحديث الصفحة أو إغلاقها.',
  staleGame: 'تغيّر اللاعبون أو الأسئلة. ابدؤوا لعبة جديدة.',
  pausedTitle: 'اللعبة متوقفة مؤقتًا',
  resumeGame: 'متابعة اللعبة',
  discardGame: 'إلغاء اللعبة',
  discardConfirm: 'هل تريد إلغاء اللعبة المتوقفة؟ لن تُحفظ النتيجة.',
  resumeBanner: 'لديكم لعبة لم تكتمل',
});
Object.assign(I18N.en, {
  temporaryGame: 'Browser storage is unavailable. Reloading or closing this tab will lose the game.',
  staleGame: 'The players or questions have changed. Start a new game.',
  pausedTitle: 'Game paused',
  resumeGame: 'Resume game',
  discardGame: 'Discard game',
  discardConfirm: 'Discard the paused game? The score will not be saved.',
  resumeBanner: 'You have an unfinished game',
});

const snapshottable = (g) => g && ['quick', 'full', 'learn', 'car'].includes(g.mode);

// Called at the end of every render, on pause and on pagehide.
function checkpoint() {
  const g = S.game;
  if (!snapshottable(g)) return;
  if (g.saved || S.screen === 'final') return Storage.saveGame(null); // finished: never resumable, never saved twice
  if (!PLAY_SCREENS.includes(S.screen)) return; // e.g. the pause screen keeps the last checkpoint
  const left = timer ? (timer.pausedLeft ?? timer.end - Date.now()) : null;
  Storage.saveGame({
    v: SNAP_V,
    screen: S.screen,
    players: S.players,
    savedAt: Date.now(),
    preset: S.lastPreset || null,
    used: [...g.picker.used],
    revisions: Object.fromEntries([...g.picker.used].map(id => [id, revisionOf(byId[id])])),
    timer: left == null ? null : { left: Math.max(0, left), total: timer.total },
    game: { ...g, picker: undefined },
  });
}

// Parse-don't-validate: anything off (old version, unknown question, roster mismatch) is treated as no snapshot.
function readSnapshot() {
  const s = Storage.gameSnapshot();
  try {
    const g = s?.game;
    const ints = (a) => Array.isArray(a) && a.every(Number.isInteger);
    const ok = s.v === SNAP_V && PLAY_SCREENS.includes(s.screen) && snapshottable(g) && !g.saved && [undefined, 'ar', 'en'].includes(g?.lang) &&
      Array.isArray(s.players) && s.players.length === S.players.length && s.players.every((p,i) =>
        p && Object.hasOwn(g.scores, p.id) && ['id','name','level','lang'].every(key => p[key] === S.players[i][key])) &&
      (!s.timer || (Number.isFinite(s.timer.left) && s.timer.left >= 0 && s.timer.total > 0)) &&
      Array.isArray(s.used) && s.used.every(id => Object.hasOwn(byId,id) && s.revisions?.[id] === revisionOf(byId[id]) &&
        (!PUBLISHER.release || publisherIds.has(id)) && (!S.settings.verifiedOnly || S.review.verified[id]) && !S.review.retired[id]) &&
      (['car','learn'].includes(g.mode) ? s.screen === 'car' && byId[g.car?.cur?.qid] &&
        (g.mode !== 'learn' || Array.isArray(g.car.queue)) : Array.isArray(g.rounds) &&
        Number.isInteger(g.r) && Number.isInteger(g.t) &&
        (g.rounds[g.r]?.turns[g.t] || (['roundEnd','stars'].includes(s.screen) && g.t === g.rounds[g.r]?.turns.length)) &&
        g.rounds.every((r) => r.turns.every((tn) => (!tn.qid || byId[tn.qid]) && (tn.order == null || ints(tn.order)))));
    return ok ? s : null;
  } catch {
    return null;
  }
}

function pauseGame() {
  if (!snapshottable(S.game)) return;
  checkpoint();
  go('pause'); // go() stops the timer, speech and pending transitions
}

function resumeGame() {
  const s = readSnapshot();
  if (!s) {
    Storage.saveGame(null);
    S.game = null;
    return go('home');
  }
  const picker = makePicker();
  s.used.forEach((id) => picker.used.add(id));
  S.game = { ...s.game, picker };
  if (s.savedAt) S.game.startedAt += Math.max(0, Date.now() - s.savedAt);
  S.lastPreset = s.preset || undefined;
  if (S.game.mode === 'learn') S.study = S.game.study;
  const resumeTimerFor = (onEnd) => {
    if (!s.timer) return;
    startTimer(s.timer.left / 1000, onEnd);
    if (timer) timer.total = s.timer.total; // keep the bar where it was
  };
  if (s.screen === 'question') {
    const turn = curTurn();
    // Paused during the brief answer reveal: carry on to where that reveal was going.
    if (turn.locked) return go(turn.reveal?.showAnswer === false ? 'stealOffer' : 'feedback');
    go('question');
    if (!turn.stealer) {
      if (s.timer) resumeTimerFor(() => answer(null));
      else if (turn.speaking) { turn.speaking = false; startDeadline(turn); }
    }
    return;
  }
  if (s.screen === 'lightning') {
    const turn = curTurn();
    if (turn.done) return go('lightningEnd');
    go('lightning');
    return resumeTimerFor(endLightning);
  }
  if (s.screen === 'buzz') {
    const turn = curTurn();
    if (!turn.result) turn.start = Date.now(); // the level head-start restarts rather than using an old clock
    go('buzz');
    if (!turn.result && !buzzNeedsScroll()) resumeTimerFor(turn.buzzed ? () => buzzAnswer(null) : buzzReveal);
    return;
  }
  go(s.screen);
}

function discardGame() {
  if (!confirm(t('discardConfirm'))) return;
  Storage.saveGame(null);
  S.game = null;
  go('home');
}

// Markup for the home screen; empty when there is nothing to resume.
function resumeBanner() {
  if (!readSnapshot()) return Storage.gameSnapshot() ? `<p class="hint">${t('staleGame')}</p>` : '';
  return `
    <section class="card center resume-banner">
      <p><b>${t('resumeBanner')}</b></p>
      <div class="stack">
        <button class="btn btn-gold" data-action="resumeGame">${icon('play')} ${t('resumeGame')}</button>
        <button class="btn btn-ghost" data-action="discardGame">${t('discardGame')}</button>
      </div>
    </section>`;
}

VIEWS.pause = () => `
  <main class="screen narrow">
    <div class="card center">
      <div class="big-emoji">${icon('pause')}</div>
      <h2>${t('pausedTitle')}</h2>
      ${Storage.temporary ? `<p>${t('temporaryGame')}</p>` : ''}
      <div class="stack">
        <button class="btn btn-big btn-gold" data-action="resumeGame">${icon('play')} ${t('resumeGame')}</button>
        <button class="btn btn-ghost" data-action="go" data-to="home">${t('home')}</button>
        <button class="btn btn-ghost" data-action="discardGame">${t('discardGame')}</button>
      </div>
    </div>
  </main>`;
