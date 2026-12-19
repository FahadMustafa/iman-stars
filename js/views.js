/* global S, t, tr, esc, pick, dirOf, stars, playerById, curRound, curTurn, byId, QUESTIONS, Storage, Badges,
   POINTS, ROUND_ORDER, OPTION_SHAPES, MAX_PLAYERS, FLAG_REASONS, FLAG_ICONS, CHALLENGE_TIERS,
   paceSeconds, BUZZ, tilePoints, ranked, standings, formatDate, canSpeak, answerText, questionText,
   orderScore, buzzLockLeft, Cast, num */
// Every screen is a function returning HTML. Buttons carry data-action, handled in actions.js.

// ---------- shared pieces ----------

function syncChip() {
  if (Storage.needsFamily) return '';
  if (!Storage.online) return `<span class="chip sync off" title="${t('offlineHint')}">📴 ${t('offline')}</span>`;
  if (Storage.pendingCount) return `<button class="chip sync" data-action="syncNow" title="${t('pendingHint')}">⏳ ${Storage.pendingCount}</button>`;
  return '';
}

// Cast to TV: a little screen icon; it glows while a TV is showing the game.
function castBtn() {
  if (typeof Cast === 'undefined') return '';
  const on = Cast.isConnected();
  return `<button class="icon-btn cast-btn ${on ? 'on' : ''}" data-action="openCast" aria-label="${t('castTitle')}" title="${t('castTitle')}"><svg aria-hidden="true" viewBox="0 0 24 24" class="glyph" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/></svg></button>`;
}

function topBar(showBack = true, backTo = 'home') {
  const backArrow = icon('back');
  return `
    <header class="topbar">
      ${showBack ? `<button class="icon-btn" data-action="go" data-to="${backTo}" aria-label="${t('back')}">${backArrow}</button>` : '<span></span>'}
      <div class="topbar-right">
        ${syncChip()}
        <button class="chip" data-action="toggleLang">${S.settings.uiLang === 'ar' ? 'English' : 'العربية'}</button>
        ${castBtn()}
        <button class="icon-btn" data-action="toggleSound" aria-pressed="${!!S.settings.sound}" aria-label="${t('sound')}">${icon(S.settings.sound ? "sound" : "mute")}</button>
      </div>
    </header>`;
}

function gameTop(label) {
  const g = S.game;
  let text = label;
  if (!text) {
    const round = curRound();
    text = `${roundIcon(round.type)} ${t('roundN', { n: g.r + 1, total: g.rounds.length })} · ${t(`type_${round.type}`)}`;
  }
  return `
    <header class="topbar game-top">
      <button class="icon-btn" data-action="pauseGame" aria-label="${t('pauseLabel')}">${icon("pause")}</button>
      <div class="round-label">${text}</div>
      <div class="topbar-right">
        ${castBtn()}
        <button class="icon-btn" data-action="toggleSound" aria-pressed="${!!S.settings.sound}" aria-label="${t('sound')}">${icon(S.settings.sound ? "sound" : "mute")}</button>
      </div>
    </header>`;
}

function scoreStrip(activeId) {
  const g = S.game;
  return `
    <div class="score-strip count-${S.players.length}">
      ${S.players.map((p) => `
        <div style="--player:${playerColour(p)}" class="score-chip ${p.id === activeId ? 'active' : ''}">
          <span class="avatar">${portrait(p)}</span>
          <span class="score-name">${esc(p.name)}</span>
          <b data-score="${esc(p.id)}">${num(g.shown[p.id])}</b>
          ${num(g.streak[p.id]) >= 2 ? `<span class="streak">🔥${num(g.streak[p.id])}</span>` : ''}
        </div>`).join('')}
    </div>`;
}

function seg(action, current, items, extra = '') {
  return `<div class="seg">${items.map(([value, label]) => `
    <button aria-pressed="${String(current) === String(value)}" class="seg-btn ${String(current) === String(value) ? 'on' : ''}" data-action="${action}" data-value="${value}" ${extra}>${label}</button>`).join('')}</div>`;
}

const count = (list) => (Array.isArray(list) ? list.length : 0); // paused-game snapshots come from storage
const nextArrow = () => (S.settings.uiLang === 'ar' ? '◀' : '▶');

const flagBtn = (qid, cls = '') => `<button class="flag-btn ${cls} ${S.review.flags[qid] ? 'on' : ''}" data-action="flag" data-id="${qid}" aria-label="${t('flagQuestion')}" title="${t('flagQuestion')}">${icon('flag')}</button>`;

// The time rule shown before a round, computed from the same numbers the clock uses.
function paceNote(type) {
  if (S.game.pace === 'relaxed') return t(`paceRelaxed_${type === 'lightning' || type === 'buzz' ? type : 'q'}`);
  if (type === 'buzz') return t('paceBuzz', { s: paceSeconds('buzzAnswer', 1) });
  const kind = type === 'lightning' || type === 'who' || type === 'order' ? type : 'question';
  const [a, b, c] = [1, 2, 3].map((l) => paceSeconds(kind, l));
  return t('paceSecs', { a, b, c });
}

function timerBar(withSeconds = false) {
  return `<div class="timer">${withSeconds ? '<span class="timer-secs" id="timerSecs"></span>' : ''}<div class="timer-fill" id="timerFill"></div></div>`;
}

// Live feedback while a family types the code they want.
function codeCheck(code) {
  const n = normCode(code).length;
  const problem = codeProblem(code);
  if (problem === 'short') return t('obCodeShort', { n, min: NEW_CODE });
  if (problem) return t('obErr_weak');
  return n >= STRONG_CODE ? `<span class="good">✓ ${t('obCodeOk')}</span>` : t('obCodeWeak');
}

// The family code is a secret on a shared screen: hidden until someone deliberately reveals it.
function codeBox(code, cls = '') {
  return `<div class="code-display ${cls}" dir="auto">${S.codeShown ? esc(code) : '•••-•••-•••'}</div>
    <button class="btn btn-small btn-ghost" data-action="revealCode" aria-pressed="${!!S.codeShown}">${S.codeShown ? `🙈 ${t('hideCode')}` : `👁 ${t('showCode')}`}</button>`;
}
const codeType = () => (S.codeShown ? 'text' : 'password');

function citation(q, lang) {
  return `<details class="citation" lang="${lang}" dir="${dirOf(lang)}"><summary>${tr(lang,'sourceBtn')}</summary>
    <p class="source">${esc(q.source[lang])}</p></details>`;
}

const verifiedTotal = () => QUESTIONS.filter((q) => S.review.verified[q.id]).length;
const rankOf = (name) => Badges.forPlayer(name.trim(), S.history).rank;

// Both languages, when players at the table read different ones.
function langsInPlay() {
  const langs = [...new Set(S.players.map((p) => p.lang))];
  const ui = S.settings.uiLang;
  return langs.includes(ui) ? [ui, ...langs.filter((l) => l !== ui)] : langs;
}

// ---------- views ----------

const VIEWS = {
  loading: () => `<div class="center-screen"><img width="72" src="icons/star.svg" alt=""></div>`,

  // ---------- first-time setup ----------

  welcome: () => `
    ${topBar(false)}
    <main class="screen welcome">
      ${masthead()}
      <p class="play-line">${t('together')}</p>
      <div class="welcome-actions">
        <button class="btn btn-gold btn-big start-btn" data-action="playGuest">${icon('play')} ${t('playNow')}</button>
        <button class="family-link" data-action="onboardLang" data-value="${esc(S.settings.uiLang)}">${icon('family')} ${t(S.cfg.multiFamily ? 'familyAccess' : 'localAccess')}</button>
      </div>
      <button class="quiet about-link" data-action="about">${icon('book')} ${t('aboutGame')}</button>
    </main>`,

  familyChoice: () => `
    ${topBar(true, Storage.guest ? "home" : "welcome")}
    <main class="screen narrow onboard">
      <div class="card center">
        <div class="big-emoji zoom">🏡</div>
        <h1>${t('obWelcome')}</h1>
        ${S.onboard.carry?.game ? `<p>${t('savePreview')}</p>
          <div class="carry-preview">${S.onboard.carry.game.players.map(p => `<bdi>${esc(p.name)} · ${num(p.score)}</bdi>`).join(' ')}</div>` : ''}
        <p class="rules">${t('obWhy')}</p>
        <div class="stack">
          <button class="btn btn-big btn-gold btn-glow" data-action="go" data-to="familyNew">✨ ${t('obNew')}</button>
          <button class="btn btn-ghost" data-action="go" data-to="familyJoin">🔑 ${t('obHaveCode')}</button>
        </div>
      </div>
    </main>`,

  familyNew: () => {
    const o = S.onboard;
    return `
    ${topBar(true, Storage.guest ? 'home' : 'familyChoice')}
    <main class="screen narrow onboard">
      <form class="card" data-form="create">
        <h2 class="center">✨ ${t('obNew')}</h2>
        <label class="field">
          <b>${t('obFamilyName')}</b>
          <input class="name-input" data-input="obName" value="${esc(o.name)}" maxlength="40" placeholder="${t('obFamilyNamePh')}" autocomplete="off">
        </label>
        <label class="field">
          <b>${t('obPickCode')}</b>
          <div class="code-row">
            <input class="name-input code-input" type="${codeType()}" data-input="obCode" value="${esc(o.code)}" maxlength="60" placeholder="${t('obCodePh')}"
              autocomplete="off" autocapitalize="none" spellcheck="false">
            <button type="button" class="icon-btn" data-action="revealCode" aria-pressed="${!!S.codeShown}" aria-label="${t(S.codeShown ? 'hideCode' : 'showCode')}" title="${t(S.codeShown ? 'hideCode' : 'showCode')}">${S.codeShown ? '🙈' : '👁'}</button>
            <button type="button" class="icon-btn" data-action="copyObCode" aria-label="${t('copyCode')}" title="${t('copyCode')}">📋</button>
            <button type="button" class="icon-btn dice" data-action="onboardSuggest" aria-label="${t('obSuggest')}" title="${t('obSuggest')}">${icon('star')}</button>
          </div>
          <small id="codeCheck" class="code-check">${codeCheck(o.code)}</small>
        </label>
        <p class="tip">💡 ${t('obCodeTip')}</p>
        ${o.error ? `<p class="error center">${t(`obErr_${o.error}`)}</p>` : ''}
        <div class="stack"><button class="btn btn-big btn-gold" type="submit" ${o.busy ? 'disabled' : ''}>${o.busy ? '…' : t('obCreate')}</button></div>
      </form>
    </main>`;
  },

  familyJoin: () => {
    const o = S.onboard;
    const current = Storage.family;
    return `
    ${topBar(true, current?.code || Storage.guest ? 'home' : 'familyChoice')}
    <main class="screen narrow onboard">
      <form class="card center" data-form="join">
        <div class="big-emoji">🔑</div>
        <h2>${t('obJoinTitle')}</h2>
        <p>${t('obJoinBody')}</p>
        <input class="name-input code-input center" type="${codeType()}" data-input="obJoin" value="${esc(o.joinCode)}" maxlength="60"
          placeholder="${t('obCodePh')}" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="${t('familyCode')}">
        <button type="button" class="link-btn" data-action="revealCode" aria-pressed="${!!S.codeShown}">${S.codeShown ? `🙈 ${t('hideCode')}` : `👁 ${t('showCode')}`}</button>
        ${o.carry ? `<p class="hint">💾 ${t('saveJoinHint')}</p>` : ''}
        ${current?.code ? `<p class="hint">${t('obSwitchNote', { name: esc(current.name || '—') })}</p>` : ''}
        ${o.error ? `<p class="error">${t(`obErr_${o.error}`)}</p>` : ''}
        <div class="stack">
          <button class="btn btn-big btn-gold" type="submit" ${o.busy ? 'disabled' : ''}>${o.busy ? '…' : t('obJoin')}</button>
          ${current?.code ? '' : `<button type="button" class="link-btn" data-action="go" data-to="familyNew">${t('obNewInstead')}</button>`}
        </div>
      </form>
    </main>`;
  },

  familyReady: () => {
    const f = Storage.family;
    return `
    <main class="screen narrow onboard">
      <div class="card center ready-card">
        <div class="rays"></div>
        <div class="big-emoji zoom">🎉</div>
        <h1>${t('obReady', { name: esc(f.name) })}</h1>
        <p>${t('obReadyBody')}</p>
        ${codeBox(f.code)}
        <div class="row">
          <button class="btn btn-small btn-ghost" data-action="copyCode">📋 ${t('copyCode')}</button>
          <button class="btn btn-small btn-ghost" data-action="shareJoin">📲 ${t('addDevice')}</button>
        </div>
        <button class="btn btn-big btn-gold btn-glow" data-action="onboardFinish">${t('obStart')} ${nextArrow()}</button>
      </div>
    </main>`;
  },

  home: () => {
    const mode = S.settings.mode || 'quick';
    const flags = Object.keys(S.review.flags).length;
    const label = Storage.family?.name ? t('familyOf', { name: Storage.family.name }) : t(Storage.guest ? 'guestTitle' : 'players');
    return `
    ${topBar(false)}
    <main class="screen lobby">
      ${masthead()}
      ${resumeBanner()}
      <section class="family-panel">
        <div class="line">
          <h2>${esc(label)}</h2>
          <button class="quiet" data-action="go" data-to="players">${icon('edit')} ${t('editPlayers')}</button>
        </div>
        <div class="roster count-${S.players.length}">
          ${S.players.map((p) => `<button data-action="profile" data-name="${esc(p.name.trim())}">
            ${portrait(p)}<bdi>${esc(p.name)}</bdi>
            <small title="${t('rank_' + rankOf(p.name).id)}" aria-label="${t('level' + p.level)} · ${t('rank_' + rankOf(p.name).id)}">${'★'.repeat(p.level)}</small>
          </button>`).join('')}
        </div>
        <button class="mode-row" data-action="go" data-to="modes">
          ${modeIcon(mode)}<span><b>${t('mode_' + mode)}</b><small>${modeHint(mode)}</small></span>
          <strong>${t('changeMode')} ${icon('down')}</strong>
        </button>
        <button class="btn btn-big btn-gold start-btn" data-action="launch">${icon('play')} ${t('start')}</button>
      </section>
      <nav class="lobby-nav">
        <button data-action="go" data-to="leaderboard">${icon('trophy')} ${t('leaderboard')}</button>
        <button data-action="go" data-to="constellation">${icon('sky')} ${t('ourSky')} · ${skyTotals().total}</button>
        <button data-action="go" data-to="settings">${icon('settings')} ${t('settings')}${flags ? ` (${flags})` : ''}</button>
      </nav>
      ${S.installPrompt ? `<button class="link-btn" data-action="install">${t('install')}</button>` : ''}
    </main>`;
  },

  modes: () => `${topBar()}
    <main class="screen narrow">
      <h1>${t('whichGame')}</h1>
      <p class="hint">${t('pace')} · ${t('pace_' + S.settings.pace)}</p>
      <div class="card modes">
        ${['quick','full','car','learn'].map((mode) => `
          <button class="mode-row" data-action="chooseMode" data-value="${mode}" aria-pressed="${mode === (S.settings.mode || 'quick')}">
            ${modeIcon(mode)}<span><b>${t('mode_' + mode)}</b><small>${modeHint(mode)}</small></span>
            ${mode === (S.settings.mode || 'quick') ? icon('check') : ''}
          </button>`).join('')}
      </div>
    </main>`,

  players: () => {
    const first = S.onboard.onboarding;
    const guestStart = first && Storage.guest;
    return `
    ${topBar(!first || guestStart)}
    <main class="screen narrow editor">
      <h1>${t('obWhoPlays')}</h1>
      <p class="hint">${t('nicknameHint')}</p>
      <div class="player-list">
        ${S.players.map((p, i) => {
          const id = esc(p.id);
          const open = S.editing === p.id;
          return `<div class="card player-card">
            <div class="player-line">
              <button class="avatar-btn" data-action="faces" data-id="${id}" aria-label="${t('changeAvatar')} ${esc(p.name)}">${portrait(p)}</button>
              <input class="name-input" dir="auto" data-input="name" data-id="${id}" value="${esc(p.name)}" maxlength="16" aria-label="${t('name')} ${i+1}" autocomplete="off">
              ${S.players.length > 2 ? `<button class="icon-btn remove" data-action="removePlayer" data-id="${id}" aria-label="${t('remove')} ${esc(p.name)}">${icon('close')}</button>` : ''}
            </div>
            <button class="expand-player" data-action="editPlayer" data-id="${id}" aria-expanded="${open}">
              <span>${t('level'+p.level)}</span><span>${p.lang === 'ar' ? 'العربية' : 'English'}</span>${icon('down')}
            </button>
            ${open ? `<div class="preferences">
              ${seg('setLevel', p.level, [[1,t('beginner')],[2,t('middle')],[3,t('advanced')]], `data-id="${id}"`)}
              <div class="field-row"><span class="field-label">${t('questionLang')}</span>
              ${seg('setPlayerLang', p.lang, [['ar','العربية'],['en','English']], `data-id="${id}"`)}</div>
            </div>` : ''}
          </div>`;
        }).join('')}
      </div>
      ${S.players.length < MAX_PLAYERS ? `<button class="quiet add" data-action="addPlayer">${icon('plus')} ${t('addPlayer')}</button>` : ''}
      <p class="error" id="roster-error" role="alert"></p>
      <div class="editor-done">
        ${first && !PUBLISHER.release ? `<small>${t('firstNote')}</small>` : ''}
        <button class="btn btn-big btn-gold start-btn" data-action="onboardPlayersDone">
          ${icon(guestStart ? 'play' : 'check')} ${guestStart ? t('playQuick') : first ? t('next') : t('doneEditing')}
        </button>
      </div>
    </main>`;
  },

  portraits: () => {
    const p = playerById(S.faceId);
    return `${topBar(true, 'players')}<main class="screen narrow">
      <h1>${t('changeAvatar')}</h1>
      <div class="card faces">
        ${AVATARS.map((avatar, i) => `<button data-action="pickFace" data-value="${i}" aria-pressed="${avatar === p.avatar}" aria-label="${t('changeAvatar')} ${avatar}">${portrait({...p,avatar})}</button>`).join('')}
      </div>
      <button class="btn btn-gold start-btn" data-action="go" data-to="players">${t('doneEditing')}</button>
    </main>`;
  },

  about: () => `${topBar(true, S.aboutFrom || 'home')}
    <main class="screen narrow">
      <h1>${t('aboutGame')}</h1>
      <section class="card article">
        <h2>${t('title')}</h2><p>${t('howTo')}</p>
        <h2>${t('sources')}</h2><p>${t('method')}</p>
        <p>${t('publisherCount',{n:publisherIds.size,total:QUESTIONS.length})}</p>
        <h2>${t('privacy')}</h2><p>${t('privacyText')}</p>
      </section>
    </main>`,

  constellation: () => familySky(),

  settings: () => {
    const s = S.settings;
    const onOff = (key) => seg('setSetting', s[key], [[true, t('on')], [false, t('off')]], `data-key="${key}"`);
    return `
    ${topBar()}
    <main class="screen">
      <h1>${t('settings')}</h1>
      <div class="row parent-links">
        <button class="btn btn-ghost light" data-action="reviewFlagged">${icon('book')} ${t('review')} (${Object.keys(S.review.flags).length})</button>
        <button class="btn btn-ghost light" data-action="about">${t('aboutGame')}</button>
      </div>
      <div class="card settings">
        <div class="setting"><div><b>${t('uiLang')}</b></div>${seg('setSetting', s.uiLang, [['ar', 'العربية'], ['en', 'English']], 'data-key="uiLang"')}</div>
        <div class="setting"><div><b>${t('sound')}</b><small>${t('soundHint')}</small></div>${onOff('sound')}</div>
        <div class="setting"><div><b>${t('vibrate')}</b><small>${t('vibrateHint')}</small></div>${onOff('vibrate')}</div>
        <div class="setting column"><div><b>${t('pace')}</b><small>${t(`paceHint_${s.pace}`)}</small></div>${seg('setSetting', s.pace, ['relaxed', 'standard', 'fast'].map((k) => [k, t(`pace_${k}`)]), 'data-key="pace"')}</div>
        <div class="setting"><div><b>${t('readAloud')}</b><small>${t('readAloudHint')}</small></div>${onOff('readAloud')}</div>
        <div class="setting"><div><b>${t('surprises')}</b><small>${t('surprisesHint')}</small></div>${onOff('surprises')}</div>
        <div class="setting"><div><b>${t('perRound')}</b><small>${t('perRoundHint')}</small></div>${seg('setSetting', s.perRound, [[1, '1'], [2, '2'], [3, '3']], 'data-key="perRound"')}</div>
        <div class="setting column"><div><b>${t('roundsSetting')}</b><small>${t('roundsHint')}</small></div>
          <div class="round-toggles">${ROUND_ORDER.map((type) => `
            <button class="round-toggle ${s.rounds.includes(type) ? 'on' : ''}" aria-pressed="${s.rounds.includes(type)}" data-action="toggleRound" data-value="${type}">
              <span>${roundIcon(type)}</span>${t(`type_${type}`)}</button>`).join('')}</div>
        </div>
        <div class="setting"><div><b>${t('verifiedOnly')}</b><small>${t('verifiedOnlyHint')}</small></div>${onOff('verifiedOnly')}</div>
      </div>
      <h2 class="section-title">${t('dataTitle')}</h2>
      <div class="card settings">
        <p>${t(Storage.guest ? 'guestRetention' : S.cfg.multiFamily ? 'retention' : 'localRetention')}</p>
        ${Storage.guest ? '' : `<div class="setting"><div><b>${t('syncStatus')}</b><small>${Storage.online ? (Storage.pendingCount ? t('pendingHint') : t('syncedHint')) : t('offlineHint')}</small></div>
          <button class="btn btn-small btn-ghost" data-action="syncNow">↻ ${t('syncNow')}</button></div>`}
        <div class="setting"><div><b>${t('backup')}</b><small>${t('backupHint')}</small></div>
          <div class="row">
            <button class="btn btn-small btn-ghost" data-action="exportData">⬇ ${t('exportData')}</button>
            <label class="btn btn-small btn-ghost file-btn">⬆ ${t('importData')}<input type="file" accept="application/json,.json" data-input="importFile" hidden></label>
          </div></div>
      </div>
      ${S.cfg.multiFamily && Storage.family?.code ? `
      <h2 class="section-title">🏡 ${t('familyTitle')}</h2>
      <div class="card settings">
        <div class="setting"><div><b>${esc(Storage.family.name || '—')}</b><small>${t('familyHint')}</small></div></div>
        <div class="setting"><div><b>${t('familyCode')}</b>${codeBox(Storage.family.code, 'small')}</div>
          <button class="btn btn-small btn-ghost" data-action="copyCode">📋 ${t('copyCode')}</button></div>
        <div class="setting"><div><b>${t('addDevice')}</b><small>${t('addDeviceHint')}</small></div>
          <button class="btn btn-small btn-gold" data-action="shareJoin">📲 ${t('shareLink')}</button></div>
        <div class="setting"><div><b>${t('inviteFamily')}</b><small>${t('inviteFamilyHint')}</small></div>
          <button class="btn btn-small btn-ghost" data-action="inviteFamily">✉️ ${t('shareLink')}</button></div>
        <div class="setting"><div><b>${t('leaveFamily')}</b><small>${t('leaveFamilyHint')}</small></div>
          <button class="btn btn-small btn-ghost danger-text" data-action="leaveFamily">${t('leave')}</button></div>
        <details class="delete-family">
          <summary>${t('deleteFamily')}</summary>
          <p>${t('deleteScope')}</p>
          <button class="btn btn-small btn-ghost" data-action="exportData">${t('exportData')}</button>
          <form data-form="delete">
            <label class="field">${t('confirmCode')}
              <input class="name-input" name="confirmation" type="password" autocomplete="off" required>
            </label>
            <button class="btn btn-red" type="submit">${t('deleteFamily')}</button>
          </form>
        </details>
      </div>` : ''}
      ${Storage.guest ? `
      <h2 class="section-title">👋 ${t('guestTitle')}</h2>
      <div class="card settings">
        <div class="setting"><div><b>${t('saveGuest')}</b><small>${t('guestHint')}</small></div>
          <button class="btn btn-small btn-gold" data-action="saveGuest">💾 ${t('saveGuest')}</button></div>
        <div class="setting"><div><b>${t('clearGuest')}</b><small>${t('clearGuestHint')}</small></div>
          <button class="btn btn-small btn-ghost danger-text" data-action="clearGuest">${t('clearGuest')}</button></div>
      </div>` : ''}
    </main>`;
  },

  leaderboard: () => {
    const rows = standings();
    const medals = ['🥇', '🥈', '🥉'];
    const games = S.history.filter(g => g.mode !== 'learn').reverse().slice(0, 30);
    return `
    ${topBar()}
    <main class="screen">
      <h1>🏆 ${t('leaderboard')}</h1>
      ${rows.length ? `
        <p class="hint">${t('tapForProfile')}</p>
        <div class="card table-card">
          <table class="board">
            <thead><tr>
              <th></th><th>${t('player')}</th><th>${t('wins')}</th><th>${t('games')}</th>
              <th>${t('totalPoints')}</th><th>${t('best')}</th><th>${t('accuracy')}</th>
            </tr></thead>
            <tbody>
              ${rows.map((r, i) => `
                <tr class="clickable" tabindex="0" data-action="profile" data-name="${esc(r.name)}">
                  <td class="medal">${medals[i] || i + 1}</td>
                  <td class="who-cell"><span class="avatar">${portrait(r)}</span>${esc(r.name)} <small class="rank-label">${rankOf(r.name).icon} ${t('rank_' + rankOf(r.name).id)}</small></td>
                  <td><b>${num(r.wins)}</b></td><td>${num(r.games)}</td><td>${num(r.points)}</td><td>${num(r.best)}</td>
                  <td>${r.answered ? Math.round((num(r.correct) / num(r.answered)) * 100) : 0}%</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <h2 class="section-title">${t('pastGames')}</h2>
        <div class="games-list">
          ${games.map((game) => `
            <div class="card game-row">
              <div class="game-date">${game.mode === 'car' ? '🚗 ' : game.mode === 'quick' ? '⚡ ' : ''}${formatDate(game.date)}</div>
              <div class="game-scores">
                ${game.players.map((p) => `
                  <span class="game-chip ${(game.winners || []).includes(p.name) ? 'winner' : ''}">
                    ${(game.winners || []).includes(p.name) ? '👑' : ''}${portrait(p)} ${esc(p.name)} <b>${num(p.score)}</b>
                  </span>`).join('')}
              </div>
            </div>`).join('')}
        </div>
        <button class="btn btn-ghost danger" data-action="clearHistory">${t('clearHistory')}</button>
      ` : `<div class="card empty">${t('noGames')}</div>`}
    </main>`;
  },

  profile: () => {
    const name = S.profileName;
    const { totals: s, rank, badges } = Badges.forPlayer(name, S.history);
    const player = S.players.find((p) => p.name.trim() === name);
    const avatar = player?.avatar || S.history.flatMap((g) => g.players).find((p) => p.name === name)?.avatar || '🙂';
    const have = new Set(badges.map((b) => b.id));
    const pct = (c, a) => (a ? Math.round((c / a) * 100) : 0);
    return `
    ${topBar(true, S.profileFrom || "leaderboard")}
    <main class="screen narrow">
      <div class="card center profile-head">
        <div class="big-avatar still">${portrait(player || { avatar })}</div>
        <h1>${esc(name)}</h1>
        <p class="rank-title">${rank.icon} ${t(`rank_${rank.id}`)}</p>
        <div class="xp"><div class="xp-fill" style="width:${Math.round(rank.progress * 100)}%"></div></div>
        <p class="hint">${rank.next ? t('toNextRank', { n: rank.next.at - s.points, rank: `${rank.next.icon} ${t(`rank_${rank.next.id}`)}` }) : t('maxRank')}</p>
        <div class="stat-grid">
          <div><b>${num(s.games)}</b><small>${t('games')}</small></div>
          <div><b>${num(s.wins)}</b><small>${t('wins')}</small></div>
          <div><b>${num(s.points)}</b><small>${t('totalPoints')}</small></div>
          <div><b>${pct(s.correct, s.answered)}%</b><small>${t('accuracy')}</small></div>
          <div><b>${num(s.bestStreak)}</b><small>${t('bestStreak')}</small></div>
          <div><b>${num(s.steals)}</b><small>${t('steals')}</small></div>
        </div>
      </div>
      ${player ? `<div class="card center">
        ${revisit(name).length ? `<p>${t('sharedScreen')}</p><button class="btn btn-gold" data-action="practise">${icon('book')} ${t('revisit')}</button>` :
          `<p>${t('noRevision')}</p><button class="btn btn-ghost" data-action="go" data-to="study">${t('mode_learn')}</button>`}
      </div>` : ''}
      <h2 class="section-title">🏅 ${t('badges')} <small>${badges.length} / ${Badges.LIST.length}</small></h2>
      <div class="badge-grid">
        ${Badges.LIST.map((b) => `
          <div class="badge ${have.has(b.id) ? 'got' : ''}">
            <span class="badge-icon">${badgeIcon(b)}</span>
            <b>${b.cat ? t('badge_cat', { cat: t(`cat_${b.cat}`) }) : t(`badge_${b.id}`)}</b>
            <small>${b.cat ? t('badgeHint_cat', { n: Badges.CAT_GOAL, cat: t(`cat_${b.cat}`) }) : t(`badgeHint_${b.id}`)}</small>
          </div>`).join('')}
      </div>
      <h2 class="section-title">📚 ${t('mastery')}</h2>
      <div class="card">
        ${Badges.CATS.map((cat) => {
          const [c, a] = s.cats[cat] || [0, 0];
          return `
          <div class="bar-row">
            <span class="bar-name">${subjectIcon(cat)} ${t(`cat_${cat}`)}</span>
            <div class="bar"><div class="bar-fill" style="width:${Math.min(100, (c / Badges.CAT_GOAL) * 100)}%"></div></div>
            <small class="mastery-num">${num(c)} ✓${a ? ` · ${pct(c, a)}%` : ''}</small>
          </div>`;
        }).join('')}
      </div>
    </main>`;
  },

  review: () => {
    const f = S.reviewFilter;
    const R = S.review;
    const cats = [...new Set(QUESTIONS.map((q) => q.cat))];
    const needle = f.search.trim().toLowerCase();
    const all = QUESTIONS.filter((q) =>
      (f.level === 'all' || String(q.level) === f.level) &&
      (f.cat === 'all' || q.cat === f.cat) &&
      (f.status === 'all' ||
        (f.status === 'verified' && R.verified[q.id]) ||
        (f.status === 'unverified' && !R.verified[q.id]) ||
        (f.status === 'flagged' && R.flags[q.id]) ||
        (f.status === 'retired' && R.retired[q.id]) ||
        (f.status === 'moved' && R.levels[q.id])) &&
      (!needle || q.id === needle || [questionText(q, 'en'), questionText(q, 'ar')].some((s) => s.toLowerCase().includes(needle))));
    const list = all.slice(0, f.limit);
    const flagCount = Object.keys(R.flags).length;

    const side = (q, lang) => `
      <div class="review-side" dir="${dirOf(lang)}" lang="${lang}">
        ${q.type === 'who'
          ? `<ol class="clues">${q.clues[lang].map((c) => `<li>${esc(c)}</li>`).join('')}</ol>`
          : `<p class="review-q">${esc(q.q[lang])}</p>`}
        ${q.type === 'order' ? `<ol class="review-options">${q.items[lang].map((o) => `<li class="right">${esc(o)}</li>`).join('')}</ol>` : ''}
        ${q.options ? `<ul class="review-options">${q.options[lang].map((o, i) => `<li class="${i === q.answer ? 'right' : ''}">${i === q.answer ? '✓ ' : ''}${esc(o)}</li>`).join('')}</ul>` : ''}
        ${q.type === 'tf' ? `<p class="right">✓ ${answerText(q, lang)}</p>` : ''}
        <p class="review-explain">${esc(q.explain[lang])}</p>
        ${citation(q,lang)}
      </div>`;

    const flagBlock = (q) => {
      const fl = R.flags[q.id];
      if (!fl) return '';
      return `
        <div class="flag-block">
          <div class="flag-reasons">${fl.reasons.length ? fl.reasons.map((r) => `<span class="reason-chip on">${FLAG_ICONS[r]} ${t(`flag_${r}`)}</span>`).join('') : `<span class="reason-chip on">⚑ ${t('flagged')}</span>`}</div>
          ${fl.note ? `<p class="flag-note">“${esc(fl.note)}”</p>` : ''}
          <small>${fl.by ? `${esc(fl.by)} · ` : ''}${formatDate(fl.at)}</small>
        </div>`;
    };

    const actions = (q) => {
      const fl = R.flags[q.id];
      const out = [];
      if (fl) {
        out.push(`<button class="btn btn-small btn-green" data-action="resolveFlag" data-id="${q.id}">✓ ${t('putBack')}</button>`);
        if (q.level < 3) out.push(`<button class="btn btn-small btn-ghost" data-action="moveLevel" data-id="${q.id}" data-value="${num(q.level) + 1}">⬆ ${t('makeHarder')}</button>`);
        if (q.level > 1) out.push(`<button class="btn btn-small btn-ghost" data-action="moveLevel" data-id="${q.id}" data-value="${num(q.level) - 1}">⬇ ${t('makeEasier')}</button>`);
        out.push(`<button class="btn btn-small btn-ghost" data-action="flag" data-id="${q.id}">✏️ ${t('editFlag')}</button>`);
        out.push(`<button class="btn btn-small btn-red" data-action="retire" data-id="${q.id}">🗑 ${t('retire')}</button>`);
      } else if (R.retired[q.id]) {
        out.push(`<button class="btn btn-small btn-ghost" data-action="unretire" data-id="${q.id}">↩ ${t('bringBack')}</button>`);
      } else {
        out.push(`<button class="btn btn-small ${R.verified[q.id] ? 'btn-green' : 'btn-ghost'}" data-action="toggleVerified" data-id="${q.id}">
          ${R.verified[q.id] ? `✓ ${t('verified')}` : t('markVerified')}</button>`);
        out.push(`<button class="btn btn-small btn-ghost" data-action="flag" data-id="${q.id}">⚑ ${t('flag')}</button>`);
      }
      if (R.levels[q.id]) out.push(`<button class="btn btn-small btn-ghost" data-action="moveLevel" data-id="${q.id}" data-value="reset">↺ ${t('resetLevel', { n: stars(q.baseLevel) })}</button>`);
      return out.join('');
    };

    return `
    ${topBar()}
    <main class="screen wide">
      <h1>📖 ${t('review')}</h1>
      <p class="hint">${t('reviewHint')}</p>
      <div class="review-stats">${t('verifiedCount', { n: verifiedTotal(), total: QUESTIONS.length })} · ${t('flaggedCount', { n: flagCount })} · ${t('retiredCount', { n: Object.keys(R.retired).length })}</div>
      ${flagCount ? `
        <div class="card report-card">
          <div><b>⚑ ${t('flaggedCount', { n: flagCount })}</b><small>${t('reportHint')}</small></div>
          <div class="row">
            <button class="btn btn-small btn-gold" data-action="copyReport">📋 ${t('copyReport')}</button>
            ${navigator.share ? `<button class="btn btn-small btn-ghost" data-action="shareReport">📤 ${t('shareReport')}</button>` : ''}
          </div>
        </div>` : ''}
      <div class="filters">
        ${seg('filter', f.status, [['all', t('all')], ['flagged', `⚑ ${t('flagged')}`], ['unverified', t('unverified')], ['verified', t('verified')], ['moved', `↕ ${t('moved')}`], ['retired', t('retired')]], 'data-key="status"')}
        ${seg('filter', f.level, [['all', t('all')], ['1', stars(1)], ['2', stars(2)], ['3', stars(3)]], 'data-key="level"')}
        <select class="select" data-input="filterCat">
          <option value="all">${t('allCategories')}</option>
          ${cats.map((c) => `<option value="${c}" ${f.cat === c ? 'selected' : ''}>${t(`cat_${c}`)}</option>`).join('')}
        </select>
        <input class="select search" type="search" data-input="search" value="${esc(f.search)}" placeholder="🔎 ${t('search')}">
      </div>
      <p class="hint">${t('showing', { n: all.length })}</p>
      <div class="review-list">
        ${list.map((q) => `
          <div class="card review-card ${R.verified[q.id] ? 'is-verified' : ''} ${R.flags[q.id] ? 'is-flagged' : ''} ${R.retired[q.id] ? 'is-retired' : ''}">
            <div class="review-meta">
              <span class="tag">${q.id}</span>
              <span class="tag">${stars(q.level)}${R.levels[q.id] ? ' ↕' : ''}</span>
              <span class="tag">${t(`type_${q.type}`)}</span>
              <span class="tag">${t(`cat_${q.cat}`)}</span>
            </div>
            ${flagBlock(q)}
            <div class="review-body">${side(q, 'ar')}${side(q, 'en')}</div>
            <div class="review-actions">${actions(q)}</div>
          </div>`).join('')}
      </div>
      ${all.length > list.length ? `<button class="btn btn-ghost" data-action="moreReview">${t('showMore', { n: all.length - list.length })}</button>` : ''}
    </main>`;
  },

  notEnough: () => `
    ${topBar()}
    <main class="screen narrow">
      <div class="card center">
        <div class="big-emoji">📖</div>
        <h2>${t('notEnoughTitle')}</h2>
        <p>${t('notEnoughBody', { n: verifiedTotal(), total: QUESTIONS.length })}</p>
        <div class="stack">
          <button class="btn btn-gold" data-action="go" data-to="review">${t('goReview')}</button>
          <button class="btn btn-ghost" data-action="go" data-to="settings">${t('settings')}</button>
        </div>
      </div>
    </main>`,

  roundIntro: () => {
    const round = curRound();
    const isFinal = S.game.r === S.game.rounds.length - 1;
    return `
    ${gameTop()}
    <main class="screen narrow">
      <div class="card center round-intro">
        <div class="rays"></div>
        <div class="big-emoji zoom">${roundIcon(round.type)}</div>
        <p class="round-kicker">${isFinal ? t('finalRound') : t('roundN', { n: S.game.r + 1, total: S.game.rounds.length })}</p>
        <h1>${t(`type_${round.type}`)}</h1>
        <p class="rules">${t(`rules_${round.type}`)}</p>
        <p class="hint small">⏱️ ${paceNote(round.type)}</p>
        ${round.type === 'challenge' ? `<p class="challenge-cat">${t('challengeCategory')}: <b>${round.cat === 'mixed' ? t('catMixed') : t(`cat_${round.cat}`)}</b></p>` : ''}
        <button class="btn btn-big btn-gold btn-glow" data-action="roundGo">${t('letsGo')}</button>
      </div>
    </main>`;
  },

  pass: () => {
    const turn = curTurn();
    const p = playerById(turn.pid);
    const jokers = S.game.jokers[p.id];
    const doubleAvailable = jokers.double || turn.double;
    const type = curRound().type;
    return `
    ${gameTop()}
    ${scoreStrip(p.id)}
    <main class="screen narrow">
      <div class="card center pass-card ${turn.golden ? 'golden' : ''}">
        <div class="rays"></div>
        <p class="hint">${type === 'lightning' ? (paceSeconds('lightning', p.level) ? t('lightningTurn', { s: paceSeconds('lightning', p.level) }) : t('lightningRelaxedTurn')) : t('questionN', { n: S.game.t + 1, total: curRound().turns.length })}</p>
        <div class="big-avatar">${portrait(p)}</div>
        <h1>${t('yourTurn', { name: esc(p.name) })}</h1>
        <p class="level-name">${stars(p.level)} ${t(`level${p.level}`)}</p>
        ${S.game.t === 0 && type !== 'challenge' ? `<p class="rules">${type === "lightning" && S.game.pace === "relaxed" ? t("rules_tf_lightning") : t('rules_' + type)}</p><p class="hint small">${paceNote(type)}</p>` : ''}
        ${turn.golden ? `<p class="golden-banner">✨ ${t('goldenQuestion')} ✨</p>` : ''}
        ${type === 'challenge' ? `
        <h2 class="tier-title">${t('chooseTier')}</h2>
        <div class="tiers">${Object.keys(CHALLENGE_TIERS).map((id) => `
          <button class="btn tier tier-${id}" data-action="chooseTier" data-value="${id}">
            <b>${t(`tier_${id}`)}</b><small>${t(`tierInfo_${id}`)}</small></button>`).join('')}</div>` : `
        <button class="joker ${turn.double ? 'armed' : ''}" data-action="toggleDouble" aria-pressed="${!!turn.double}" ${doubleAvailable ? '' : 'disabled'}>
          <span class="joker-icon">×2</span>
          <span>${turn.double ? t('doubleArmed') : doubleAvailable ? t('useDouble') : t('doubleUsed')}</span>
        </button>
        <button class="btn btn-big btn-gold btn-glow" data-action="ready">${t('ready')}</button>`}
      </div>
    </main>`;
  },

  board: () => {
    const round = curRound();
    const turn = curTurn();
    const p = playerById(turn.pid);
    const { cols } = round.board;
    return `
    ${gameTop()}
    ${scoreStrip(p.id)}
    <main class="screen wide">
      <h2 class="board-title">${portrait(p)} ${t('pickTile', { name: esc(p.name) })}</h2>
      <div class="board-grid" style="--columns:${cols.length};grid-template-columns: auto repeat(${cols.length}, 1fr)">
        <div></div>
        ${cols.map((c) => `<div class="board-cat">${subjectIcon(c.cat)} ${t(`cat_${c.cat}`)}</div>`).join('')}
        ${[0, 1, 2].map((r) => `
          <div class="board-level">${stars(r + 1)}</div>
          ${cols.map((c, ci) => {
            const tile = c.tiles[r];
            if (!tile.qid || tile.used) return `<div class="tile done">${tile.used ? '✓' : ''}</div>`;
            return `<button class="tile lvl-${num(tile.level)}" aria-label="${t('cat_'+c.cat)} · ${t('level'+tile.level)} · ${tilePoints(tile.level,p.level)}" data-action="pickTile" data-col="${ci}" data-row="${r}">${tilePoints(tile.level, p.level)}</button>`;
          }).join('')}`).join('')}
      </div>
      <p class="hint">${t('boardHint')}</p>
    </main>`;
  },

  question: () => {
    const g = S.game;
    const turn = curTurn();
    const q = byId[turn.qid];
    const p = playerById(turn.stealer || turn.pid);
    const lang = p.lang;
    const stealing = !!turn.stealer;
    const rv = turn.reveal;
    const showTimer = !stealing && !rv && !!paceSeconds('question', 1);

    let prompt;
    if (q.type === 'who') {
      const clues = q.clues[lang];
      const next = POINTS.who[turn.cluesShown] ?? null;
      prompt = `
        <h2 class="q-text">${tr(lang, 'whoAmI')}</h2>
        <ol class="clue-list">${clues.slice(0, turn.cluesShown).map((c) => `<li>${esc(c)}</li>`).join('')}</ol>
        ${!stealing && !rv && turn.cluesShown < clues.length ? `<button class="btn btn-small btn-ghost" data-action="moreClue">💡 ${tr(lang, 'moreClue', { pts: next })}</button>` : ''}
        ${!stealing ? `<p class="worth">${tr(lang, 'worth', { pts: POINTS.who[turn.cluesShown - 1] * (turn.double ? 2 : 1) * (turn.golden ? 2 : 1) })}</p>` : ''}`;
    } else {
      prompt = `<h2 class="q-text">${esc(pick(q.q, lang))}</h2>`;
    }

    // Classes for the answer reveal: the pick turns green or red, and the right one lights up.
    const revealCls = (value) => {
      if (!rv) return '';
      const isPick = String(rv.value) === String(value);
      const isRight = q.type === 'tf' ? String(q.answer) === String(value) : Number(value) === q.answer;
      if (isPick) return `chosen ${rv.correct ? 'right' : 'wrong shake'}`;
      if (rv.showAnswer && isRight) return 'right';
      return 'dim';
    };

    let options;
    if (q.type === 'tf') {
      options = `
        <button class="option opt-0 ${revealCls('true')}" data-action="answer" data-value="true" ${rv ? 'disabled' : ''}><span class="shape">✓</span>${tr(lang, 'true')}</button>
        <button class="option opt-1 ${revealCls('false')}" data-action="answer" data-value="false" ${rv ? 'disabled' : ''}><span class="shape">✗</span>${tr(lang, 'false')}</button>`;
    } else if (q.type === 'order') {
      const picked = rv ? rv.value || [] : turn.picked;
      options = `
        <div class="order-slots">
          ${[0, 1, 2, 3].map((slot) => {
            const item = picked[slot];
            const cls = rv ? (item === slot ? 'right' : 'wrong') : '';
            return `<div class="order-slot ${item != null ? 'filled' : ''} ${cls}"><span class="slot-n">${slot + 1}</span>${item != null ? esc(q.items[lang][item]) : ''}</div>`;
          }).join('')}
        </div>
        <div class="order-items">
          ${turn.order.map((i, pos) => {
            const at = picked.indexOf(i);
            return `<button class="option order-item opt-${pos} ${at >= 0 ? 'placed' : ''}" data-action="orderPick" data-value="${i}" ${rv ? 'disabled' : ''}>
              <span class="shape">${at >= 0 ? at + 1 : OPTION_SHAPES[pos]}</span>${esc(q.items[lang][i])}</button>`;
          }).join('')}
        </div>
        ${!rv ? `<div class="order-actions">
          <button class="btn btn-small btn-ghost" data-action="orderReset" ${turn.picked.length ? '' : 'disabled'}>↺ ${tr(lang, 'reset')}</button>
          <button class="btn btn-gold" data-action="orderCheck" ${turn.picked.length === 4 ? '' : 'disabled'}>✓ ${tr(lang, 'check')}</button>
        </div>` : ''}`;
    } else {
      options = turn.order.map((i, pos) => {
        const out = turn.eliminated.includes(i);
        return `<button class="option opt-${pos} ${out ? 'out' : ''} ${revealCls(i)}" data-action="answer" data-value="${i}" ${out || rv ? 'disabled' : ''}>
          <span class="shape">${OPTION_SHAPES[pos]}</span>${esc(q.options[lang][i])}</button>`;
      }).join('');
    }

    const fiftyAvailable = !stealing && !rv && !turn.tier && !['tf', 'order'].includes(q.type) && g.jokers[turn.pid].fifty && turn.eliminated.length === 0;
    return `
    ${gameTop()}
    ${scoreStrip(p.id)}
    <main class="screen">
      ${showTimer ? timerBar(true) : '<div class="timer-space"></div>'}
      <div class="card q-card ${turn.golden && !stealing ? 'golden' : ''}" dir="${dirOf(lang)}" lang="${lang}">
        <div class="q-head">
          <span class="tag">${portrait(p)} ${esc(p.name)}${stealing ? ` · 🙋 ${tr(lang, 'stealing')}` : ''}</span>
          <span class="tag">${tr(lang, `cat_${q.cat}`)}</span>
          ${turn.double && !stealing ? '<span class="tag gold">×2</span>' : ''}
          ${turn.tier ? `<span class="tag gold">${tr(lang, `tier_${turn.tier}`)} · ${num(CHALLENGE_TIERS[turn.tier]?.points)}</span>` : ''}
          ${turn.golden && !stealing ? `<span class="tag gold">✨ ${tr(lang, 'golden')}</span>` : ''}
          ${canSpeak(lang) ? `<button class="icon-btn small" data-action="readAloud" aria-label="${tr(lang, 'readAloud')}">${icon('sound')}</button>` : ''}
          ${flagBtn(q.id)}
        </div>
        ${prompt}
      </div>
      <div class="options ${q.type === 'tf' ? 'tf' : ''} ${q.type === 'order' ? 'order' : ''}" dir="${dirOf(lang)}" lang="${lang}">${options}</div>
      ${fiftyAvailable ? `<div class="center"><button class="joker small" data-action="fifty"><span class="joker-icon">50:50</span><span>${tr(lang, 'useFifty')}</span></button></div>` : ''}
    </main>`;
  },

  stealOffer: () => {
    const turn = curTurn();
    const p = playerById(turn.pid);
    const others = S.players.filter((x) => x.id !== p.id);
    return `
    ${gameTop()}
    ${scoreStrip(null)}
    <main class="screen narrow">
      <div class="card center">
        <div class="big-emoji">${turn.result.timeout ? '⏰' : '😮'}</div>
        <h1>${turn.result.timeout ? t('timeUp') : t('notQuite', { name: esc(p.name) })}</h1>
        <p class="steal-title">🙋 ${t('stealTitle', { pts: POINTS.steal })}</p>
        <div class="steal-grid">
          ${others.map((o) => `<button class="steal-btn" data-action="steal" data-id="${esc(o.id)}"><span class="avatar">${portrait(o)}</span>${esc(o.name)}</button>`).join('')}
        </div>
        <button class="btn btn-ghost" data-action="noSteal">${t('showAnswer')}</button>
      </div>
    </main>`;
  },

  feedback: () => {
    const turn = curTurn();
    const q = byId[turn.qid];
    const p = playerById(turn.pid);
    const res = turn.result;
    const stealer = turn.steal && playerById(turn.steal.pid);
    const lang = (stealer || p).lang;
    const earned = turn.earned || {};

    let banner;
    if (res.correct) {
      banner = `
        <div class="big-emoji pop">${turn.golden ? '💛' : '🌟'}</div>
        <h1 class="good">${tr(lang, 'correct', { name: `<bdi>${esc(p.name)}</bdi>` })}</h1>
        <p class="points pop">+${num(earned.points)}${earned.bonus ? ` <span class="bonus">+${num(earned.bonus)} 🔥 ${tr(lang, 'streakBonus')}</span>` : ''}</p>
        ${turn.golden ? `<p class="golden-banner">✨ ${tr(lang, 'goldenWin')} ✨</p>` : ''}`;
    } else if (stealer) {
      banner = turn.steal.correct
        ? `<div class="big-emoji pop">🙋</div><h1 class="good">${tr(lang, 'stealSuccess', { name: `<bdi>${esc(stealer.name)}</bdi>` })}</h1><p class="points pop">+${POINTS.steal}</p>`
        : `<div class="big-emoji">🤲</div><h1>${tr(lang, 'stealFail')}</h1>`;
    } else if (earned.partial) {
      banner = `<div class="big-emoji pop">👍</div><h1>${tr(lang, 'almost')}</h1><p class="points">+${num(earned.points)}</p>`;
    } else {
      banner = `<div class="big-emoji">🤲</div><h1>${res.timeout ? tr(lang, 'timeUp') : tr(lang, 'niceTry')}</h1>`;
    }

    const answerBlock = q.type === 'order'
      ? `<ol class="order-answer">${q.items[lang].map((it, i) => `<li class="${(res.value || [])[i] === i ? 'right' : ''}">${esc(it)}</li>`).join('')}</ol>`
      : `<b>${esc(answerText(q, lang))}</b>`;

    return `
    ${gameTop()}
    ${scoreStrip(null)}
    <main class="screen narrow">
      <div class="card center feedback" dir="${dirOf(lang)}" lang="${lang}">
        ${banner}
        <div class="answer-box">
          <small>${tr(lang, 'theAnswer')}</small>
          ${answerBlock}
        </div>
      </div>
      <div class="card did-you-know" dir="${dirOf(lang)}" lang="${lang}">
        <h3>💡 ${tr(lang, 'didYouKnow')}</h3>
        <p>${esc(q.explain[lang])}</p>
        ${citation(q,lang)}
      </div>
      <div class="feedback-actions">
        <button class="btn btn-big btn-gold" data-action="nextTurn">${t('next')} ${nextArrow()}</button>
        <button data-lang="${lang}" class="flag-link ${S.review.flags[q.id] ? 'on' : ''}" data-action="flag" data-id="${q.id}">⚑ ${S.review.flags[q.id] ? t('flaggedEdit') : t('reportQuestion')}</button>
      </div>
    </main>`;
  },

  lightning: () => {
    const turn = curTurn();
    const p = playerById(turn.pid);
    const q = byId[turn.qid];
    const lang = p.lang;
    const flash = turn.flash;
    turn.flash = null;
    return `
    ${gameTop()}
    ${scoreStrip(p.id)}
    <main class="screen narrow lightning">
      ${paceSeconds('lightning', p.level) ? timerBar(true) : '<div class="timer-space"></div>'}
      <div class="card q-card bolt ${flash === 'good' || flash === 'bad' ? `flash-${flash}` : ''}" dir="${dirOf(lang)}" lang="${lang}">
        <div class="q-head">
          <span class="tag">${portrait(p)} ${esc(p.name)} · #${count(turn.log) + 1}</span>
          <span class="tag">${tr(lang, `cat_${q.cat}`)}</span>
          ${flagBtn(q.id)}
        </div>
        <h2 class="q-text">${esc(q.q[lang])}</h2>
      </div>
      <div class="options tf" dir="${dirOf(lang)}" lang="${lang}">
        <button class="option opt-0" data-action="lightning" data-value="true"><span class="shape">✓</span>${tr(lang, 'true')}</button>
        <button class="option opt-1" data-action="lightning" data-value="false"><span class="shape">✗</span>${tr(lang, 'false')}</button>
      </div>
      <div class="bolt-stats">
        <span class="good">✓ ${num(turn.right)}</span>
        <span class="bad">✗ ${num(turn.wrong)}</span>
        ${num(turn.run) >= 2 ? `<span class="hot">🔥 ${num(turn.run)}</span>` : ''}
      </div>
    </main>`;
  },

  lightningEnd: () => {
    const turn = curTurn();
    const p = playerById(turn.pid);
    const lang = p.lang;
    return `
    ${gameTop()}
    ${scoreStrip(null)}
    <main class="screen narrow">
      <div class="card center">
        <div class="big-emoji pop">⚡</div>
        <h1>${t('lightningDone', { name: esc(p.name), n: num(turn.right) })}</h1>
        <p class="points pop">+${num(turn.points)}</p>
      </div>
      <details class="card bolt-log" dir="${dirOf(lang)}" lang="${lang}">
        <summary>${tr(lang,'review')} (${count(turn.log)})</summary>
        ${(Array.isArray(turn.log) ? turn.log : []).map((l) => {
          const q = byId[l.qid];
          return `<div class="bolt-row ${l.correct ? 'right' : 'wrong'}">
            <span class="bolt-mark">${l.correct ? '✓' : '✗'}</span>
            <span class="bolt-text">${esc(q.q[lang])} <b>${tr(lang, q.answer ? 'true' : 'false')}</b>
              <small>${esc(q.explain[lang])}</small>${citation(q,lang)}</span>
            ${flagBtn(q.id, 'small')}
          </div>`;
        }).join('') || `<p class="hint">${tr(lang, 'noAnswers')}</p>`}
      </details>
      <div class="feedback-actions">
        <button class="btn btn-big btn-gold" data-action="nextTurn">${t('next')} ${nextArrow()}</button>
      </div>
    </main>`;
  },

  // Buzz-in states: waiting/retry (prompt + pads), answering (pads gone, choices in the buzzer's language), reveal.
  buzz: () => {
    const g = S.game;
    const turn = curTurn();
    const q = byId[turn.qid];
    const buzzed = turn.buzzed && playerById(turn.buzzed);
    const res = turn.result;
    const langs = langsInPlay();
    const main = buzzed ? buzzed.lang : langs[0];
    const more = langs.filter((l) => l !== main);
    const state = res ? 'reveal' : buzzed ? 'answering' : turn.unlocked ? 'retry' : 'waiting';
    const optionCls = (i) => {
      if (res) return i === q.answer ? 'right' : turn.eliminated.includes(i) ? 'out' : 'dim';
      return turn.eliminated.includes(i) ? 'out' : '';
    };
    const winner = res?.pid && playerById(res.pid);
    const options = (l, live) => `
      <div class="options buzz-options" dir="${dirOf(l)}" lang="${l}">
        ${turn.order.map((i, pos) => `
          <button class="option opt-${pos} ${optionCls(i)}" ${live ? `data-action="buzzAnswer" data-value="${i}"` : 'tabindex="-1" aria-hidden="true"'} ${live && !turn.eliminated.includes(i) ? '' : 'disabled'}>
            <span class="shape">${OPTION_SHAPES[pos]}</span><span>${esc(q.options[l][i])}</span>
          </button>`).join('')}
      </div>`;
    const alt = more.length ? `
      <details class="buzz-alt">
        <summary>${t('buzzTranslation')}</summary>
        ${more.map((l) => `<div dir="${dirOf(l)}" lang="${l}"><p class="q-alt">${esc(q.q[l])}</p>
          <ol class="buzz-alt-list">${turn.order.map((i) => `<li class="${optionCls(i)}">${esc(q.options[l][i])}</li>`).join('')}</ol></div>`).join('')}
      </details>` : '';
    const relaxed = !paceSeconds('buzzWait', 1);
    const timed = !relaxed && state !== 'reveal' && !(state === 'answering' && turn.untimed);
    return `
    ${gameTop()}
    ${scoreStrip(buzzed?.id || winner?.id)}
    <main class="screen buzz-screen buzz-${state}" data-buzz-state="${state}">
      ${timed ? timerBar(true) : '<div class="timer-space"></div>'}
      <div class="card q-card" dir="${dirOf(main)}" lang="${main}">
        <div class="q-head">
          <span class="tag">🛎️ ${tr(main, 'questionN', { n: g.t + 1, total: curRound().turns.length })}</span>
          <span class="tag">${stars(q.level)}</span>
          <span class="tag">${tr(main, `cat_${q.cat}`)}</span>
          ${flagBtn(q.id)}
        </div>
        ${buzzed ? `<p class="buzz-who" role="status"><span class="avatar">${portrait(buzzed)}</span> ${tr(main, 'buzzAnswerNow', { name: `<bdi>${esc(buzzed.name)}</bdi>` })}</p>` : ''}
        <h2 class="q-text">${esc(q.q[main])}</h2>
        ${state === 'answering' ? '' : more.map((l) => `<p class="q-alt" dir="${dirOf(l)}" lang="${l}">${esc(q.q[l])}</p>`).join('')}
        ${turn.untimed && state === 'answering' ? `<p class="hint small">${tr(main, 'buzzUntimed')}</p>` : ''}
      </div>
      ${state === 'answering' ? options(main, true) + alt + (relaxed || turn.untimed ? `<button class="btn" data-action="buzzPass">${t('buzzPass')}</button>` : '') : state === 'reveal' ? options(main, false) : options(main, false).replace('buzz-options', 'buzz-options buzz-preview')}
      ${res ? `
        <div class="card center feedback buzz-result">
          ${winner ? `<div class="big-emoji pop"><span class="avatar">${portrait(winner)}</span></div><h1 class="good">${t('buzzWin', { name: esc(winner.name) })}</h1><p class="points pop">+${POINTS.buzz}</p>`
            : `<div class="big-emoji">🤲</div><h1>${t('buzzNobody')}</h1>`}
          <div class="answer-box" dir="${dirOf(main)}" lang="${main}"><small>${tr(main, 'theAnswer')}</small><b>${esc(q.options[main][q.answer])}</b></div>
          ${more.map((l) => `<p class="q-alt" dir="${dirOf(l)}" lang="${l}">${esc(q.options[l][q.answer])}</p>`).join('')}
          <p class="explain-small" dir="${dirOf(main)}" lang="${main}">💡 ${esc(q.explain[main])}</p>${citation(q,main)}
          <button class="btn btn-big btn-gold" data-action="nextTurn">${t('next')} ${nextArrow()}</button>
        </div>` : state === 'answering' ? '' : `
        <div class="buzz-dock">
        <p class="buzz-status" role="status">${turn.wrongFlash ? t('buzzAgain') : t('buzzTap')}</p>
        <div class="buzz-pads pads-${S.players.length}">
          ${S.players.map((p) => {
            const lock = buzzLockLeft(turn, p);
            const out = turn.out.includes(p.id);
            const ps = out ? 'out' : lock ? 'locked' : 'ready';
            return `<button class="buzz-pad ${ps}" data-buzz="${esc(p.id)}" ${ps === 'ready' ? '' : 'disabled'}
              style="--player:${playerColour(p)};--lock:${lock}ms"><span class="avatar">${portrait(p)}</span><b><bdi>${esc(p.name)}</bdi></b>
              ${ps === 'locked' ? `<i class="lock-bar"></i><small>${stars(p.level)}</small>` : ''}${out ? '<small>✗</small>' : ''}</button>`;
          }).join('')}
        </div>
        ${!turn.unlocked ? `<p class="hint small">${t('buzzHeadStart')}</p>` : ''}
        ${relaxed ? `<button class="btn" data-action="buzzSkip">${t('buzzSkip')}</button>` : ''}
        </div>`}
    </main>`;
  },

  roundEnd: () => {
    const rows = ranked();
    const top = Math.max(1, ...rows.map((r) => r.score));
    const surprises = S.settings.surprises;
    return `
    ${gameTop()}
    <main class="screen narrow">
      <div class="card center">
        <div class="big-emoji">📊</div>
        <h1>${t('roundOver', { n: S.game.r + 1 })}</h1>
        <div class="bars">
          ${rows.map((r, i) => `
            <div class="bar-row">
              <span class="bar-name">${i === 0 && r.score > 0 ? '👑' : ''}<span class="avatar">${portrait(r)}</span>${esc(r.name)}</span>
              <div class="bar"><div class="bar-fill grow" style="--w:${(num(r.score) / top) * 100}%"></div></div>
              <b>${num(r.score)}</b>
            </div>`).join('')}
        </div>
        ${surprises ? `<button class="btn btn-big btn-gold btn-glow" data-action="openStars">${t('starsCta')}</button>
          <button class="link-btn dark" data-action="nextRound">${t('skipStars')}</button>`
          : `<button class="btn btn-big btn-gold" data-action="nextRound">${t('nextRound')}</button>`}
      </div>
    </main>`;
  },

  stars: () => {
    const st = S.game.stars;
    const p = playerById(st.pid);
    const done = st.picked != null;
    const prize = done ? st.prizes[st.picked] : null;
    const star = '<img src="icons/star.svg" alt="">';
    return `
    ${gameTop()}
    ${scoreStrip(p.id)}
    <main class="screen narrow">
      <div class="card center">
        <div class="big-avatar">${portrait(p)}</div>
        <h1>${t('starsTitle', { name: esc(p.name) })}</h1>
        <p class="hint">${t('starsHint')}</p>
        <div class="mystery-stars">
          ${st.prizes.map((_, i) => `
            <button class="mystery-star ${st.picked === i ? 'picked' : ''}" data-action="pickStar" data-value="${i}" ${done ? 'disabled' : ''}>
              ${star}<span>${t(`star${i + 1}`)}</span></button>`).join('')}
        </div>
        ${done ? `
          <div class="star-result pop" id="starResult" role="status">
            <p>${t(`prize_${prize.id}`, { name: esc(p.name) })}</p>
          </div>
          <button class="btn btn-big btn-gold" data-action="nextRound">${t('nextRound')} ${nextArrow()}</button>`
          : `<button class="link-btn dark" data-action="nextRound">${t('skipStars')}</button>`}
      </div>
    </main>`;
  },

  final: () => {
    const rows = ranked();
    const podium = [rows[1], rows[0], rows[2]].filter(Boolean);
    const height = { 1: 'h1', 2: 'h2', 3: 'h3' };
    const g = S.game;
    const replay = g.revealed ? 'no-anim' : '';
    return `
    <main class="screen narrow final ${replay}">
      <div class="podium">
        ${podium.map((r) => `
          <div class="podium-col rank-${Math.min(r.rank, 3)}">
            <div class="podium-avatar">${portrait(r)}</div>
            <div class="podium-name">${esc(r.name)}</div>
            <div class="podium-block ${height[Math.min(r.rank, 3)]}">
              <span class="podium-rank">${['🥇', '🥈', '🥉'][Math.min(r.rank, 3) - 1]}</span>
              <b>${num(r.score)}</b>
            </div>
          </div>`).join('')}
      </div>
      ${rows[0].score ? `<div class="champ-wrap">
        <h1 class="champ">${t(rows[1]?.rank === 1 ? 'sharedWin' : 'champion')}</h1>
        <p class="winner-names">${rows.filter((r) => r.rank === 1).map((r) => `${portrait(r)} ${esc(r.name)}`).join(S.settings.uiLang === 'ar' ? ' و ' : ' & ')}</p>
      </div>` : ''}
      ${rows.length > 3 ? `<div class="card others">${rows.slice(3).map((r) => `<div class="bar-row"><span class="bar-name"><span class="avatar">${portrait(r)}</span>${esc(r.name)}</span><b>${num(r.score)}</b></div>`).join('')}</div>` : ''}
      <div id="unlocks">${g.unlocked ? VIEWS.unlocks(g.unlocked) : ''}</div>
      <p class="hint light">${t('barakallah')}</p>
      ${recap(gameOutcomes(g), rows)}
      <div class="stack">
        <button class="btn btn-big btn-gold" data-action="playAgain">${t('playAgain')}</button>
        ${Storage.guest ? `<p class="hint light">${t('guestHint')}</p>
        <button class="btn btn-ghost light" data-action="saveGuest">💾 ${t('saveGuest')}</button>` : ''}
        <div class="row">
          <button class="btn btn-ghost light" data-action="go" data-to="leaderboard">🏆 ${t('leaderboard')}</button>
          <button class="btn btn-ghost light" data-action="go" data-to="home">${t('home')}</button>
        </div>
      </div>
    </main>`;
  },

  unlocks: (list) => (list.length ? `
    <div class="card unlocks">
      <h3>🎖️ ${t('newBadges')}</h3>
      ${list.map((u) => `
        <div class="unlock-row">
          <span class="avatar">${portrait(u.player)}</span>
          <div>
            <b>${esc(u.player.name)}</b>
            ${u.rankUp ? `<div class="unlock-rank">${t('rankUp', { rank: `${u.rankUp.icon} ${t(`rank_${u.rankUp.id}`)}` })}</div>` : ''}
            <div class="unlock-badges">${u.badges.map((b) => `<span class="badge-chip">${badgeIcon(b)} ${b.cat ? t('badge_cat', { cat: t(`cat_${b.cat}`) }) : t(`badge_${b.id}`)}</span>`).join('')}</div>
          </div>
        </div>`).join('')}
    </div>` : ''),

  carSetup: () => `
    ${topBar()}
    <main class="screen narrow">
      <div class="card center">
        <div class="big-emoji">🚗</div>
        <h1>${t('carMode')}</h1>
        <p class="rules">${t('carRules')}</p>
        <div class="field-row centered">
          <span class="field-label">${t('carLevel')}</span>
          ${seg('carLevel', S.carSetup.level, [['auto', t('carAuto')], ['1', stars(1)], ['2', stars(2)], ['3', stars(3)]])}
        </div>
        <div class="player-row">
          ${S.players.map((p) => `<div class="player-pill dark"><span class="avatar">${portrait(p)}</span><span>${esc(p.name)}</span></div>`).join('')}
        </div>
        <button class="btn btn-big btn-gold btn-glow" data-action="startCar">${t('letsGo')}</button>
      </div>
    </main>`,

  car: () => {
    const g = S.game;
    const c = g.car.cur;
    const q = byId[c.qid];
    const reading = g.mode !== 'car';
    const lang = reading ? g.lang : S.settings.uiLang;
    let body;
    if (q.type === 'who') {
      body = `<h2 class="q-text">${tr(lang,'whoAmI')}</h2>
        <ol class="clue-list">${q.clues[lang].slice(0, c.revealed ? 3 : c.cluesShown).map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
        ${!c.revealed && c.cluesShown < 3 ? `<button class="btn btn-small btn-ghost" data-action="carClue">💡 ${tr(lang, 'nextClue')}</button>` : ''}`;
    } else {
      body = `<h2 class="q-text">${esc(q.q[lang])}</h2>`;
    }
    if (q.type === 'tf') body += `<p class="car-options">${tr(lang,'true')} / ${tr(lang,'false')}?</p>`;
    if (q.type === 'mcq' || q.type === 'who') {
      body += `<ol class="car-options" type="A">${c.order.map((i) => `<li class="${c.revealed && i === q.answer ? 'right' : ''}">${esc(q.options[lang][i])}</li>`).join('')}</ol>`;
    }
    if (q.type === 'order') body += `<ul class="car-options">${c.order.map((i) => `<li>${esc(q.items[lang][i])}</li>`).join('')}</ul>`;
    return `
    ${reading ? (g.reader ? topBar() : gameTop(t('mode_learn'))) : gameTop(`${icon('car')} ${t('carMode')} · ${count(g.car.asked)}`)}
    ${reading ? `<p class="hint">${t('learningN', { n: count(g.car.asked), total: count(g.car.asked) + count(g.car.queue) })}</p>` : scoreStrip(null)}
    <main class="screen narrow">
      <div class="card q-card car-card" lang="${lang}" dir="${dirOf(lang)}">
        <div class="q-head">
          <span class="tag">${stars(q.level)}</span>
          <span class="tag">${tr(lang,`cat_${q.cat}`)}</span>
          ${reading ? `<button class="quiet" data-action="translateCard">${lang === 'ar' ? 'English' : 'العربية'}</button>` : ''}
          ${reading && canSpeak(lang) ? `<button class="icon-btn" aria-label="${t('readAloud')}" data-action="readCard">${icon('sound')}</button>` : ''}
          ${flagBtn(q.id)}
        </div>
        ${body}
      </div>
      ${c.revealed ? `
        <div class="card did-you-know" lang="${lang}" dir="${dirOf(lang)}">
          <div class="answer-box"><small>${tr(lang,'theAnswer')}</small><b>${esc(answerText(q, lang))}</b></div>
          <p>${esc(q.explain[lang])}</p>
          ${citation(q,lang)}
        </div>
        ${reading ? `<div class="stack">
          <button class="btn btn-gold" data-action="readingNext" data-value="yes">${t(g.reader ? 'mastered' : 'next')}</button>
          ${g.reader ? `<button class="quiet" style="color:white" data-action="readingNext">${t('later')}</button>` : ''}
        </div>` : `<p class="steal-title center">${t('whoGotIt')}</p>
        <div class="steal-grid">
          ${S.players.map((p) => `<button class="steal-btn ${c.got.includes(p.id) ? 'picked' : ''}" data-action="carGot" data-id="${esc(p.id)}"><span class="avatar">${portrait(p)}</span>${esc(p.name)}${c.got.includes(p.id) ? ' ✓' : ''}</button>`).join('')}
        </div>
        <div class="stack">
          <button class="btn btn-big btn-gold" data-action="carNext">${t('next')} ${nextArrow()}</button>
          <button class="link-btn" data-action="carFinish">🏁 ${t('carFinish')}</button>
        </div>`}` : `
        <div class="stack"><button class="btn btn-big btn-gold btn-glow" data-action="carReveal">${t('showTheAnswer')}</button></div>`}
    </main>`;
  },

  castSheet: () => {
    const c = Cast.info();
    const head = `
      <div class="sheet-backdrop" data-action="closeCast"></div>
      <div class="sheet-panel cast-panel" role="dialog" aria-modal="true" aria-label="${t('castTitle')}">
        <div class="sheet-grip"></div>
        <h3>📺 ${t('castTitle')}</h3>`;
    if (c.status === 'live' || c.status === 'reconnecting') {
      const live = c.status === 'live' && c.tvConnected;
      const state = c.status === 'reconnecting' ? 'castReconnecting' : live ? 'castLive' : 'castWaitingTv';
      return `${head}
        <p class="cast-status ${live ? 'live' : ''}" role="status"><span class="cast-dot"></span>${t(state)} <b class="cast-room" dir="ltr">${esc(c.code)}</b></p>
        ${live && c.audio === 'tv' && !c.caps.soundReady ? `<p class="hint">🔈 ${t('castPressOk')}</p>` : ''}
        <div class="cast-audio"><span>${t('castAudio')}</span>
          ${seg('castAudio', c.audio, [['tv', `📺 ${t('castAudioTv')}`], ['phone', `📱 ${t('castAudioPhone')}`]])}</div>
        <div class="sheet-actions">
          <button class="btn btn-ghost" data-action="castDisconnect">${t('castDisconnect')}</button>
          <button class="btn btn-gold" data-action="closeCast">${t('castDone')}</button>
        </div>
      </div>`;
    }
    const busy = c.status === 'connecting';
    return `${head}
        <ol class="cast-steps">
          <li>${t('castStep1')} <b dir="ltr">iman-stars.com/tv</b></li>
          <li>${t('castStep2')}</li>
        </ol>
        <form class="cast-form" data-form="cast">
          <input class="cast-code" data-input="castCode" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false"
            dir="ltr" placeholder="K7M4QX" aria-label="${t('castCodeLabel')}" value="${esc(S.castCode || '')}">
          <button class="btn btn-gold" type="submit" ${busy ? 'disabled' : ''}>${t(busy ? 'castConnecting' : 'castConnect')}</button>
        </form>
        ${c.error ? `<p class="cast-error" role="alert">${t(c.error)}</p>` : ''}
        <p class="hint small">${t('castMirrorTip')}</p>
        <div class="sheet-actions"><button class="btn btn-ghost" data-action="closeCast">${t('cancel')}</button></div>
      </div>`;
  },

  flagSheet: () => {
    const f = S.flagging;
    const q = byId[f.qid];
    const lang = f.lang || S.settings.uiLang;
    return `
      <div class="sheet-backdrop" data-action="closeFlag"></div>
      <div class="sheet-panel" role="dialog" aria-modal="true" aria-label="${t('flagQuestion')}">
        <div class="sheet-grip"></div>
        <h3>⚑ ${t('flagQuestion')}</h3>
        <p class="sheet-q" dir="${dirOf(lang)}">${esc(questionText(q, lang))} <span class="tag">${q.id}</span></p>
        <p class="hint">${t('flagWhy')}</p>
        <div class="reason-grid">
          ${FLAG_REASONS.map((r) => `<button aria-pressed="${f.reasons.includes(r)}" class="reason-chip ${f.reasons.includes(r) ? 'on' : ''}" data-action="flagReason" data-value="${r}">${FLAG_ICONS[r]} ${t(`flag_${r}`)}</button>`).join('')}
        </div>
        <textarea class="flag-input" aria-label="${t('flagNotePh')}" data-input="flagNote" rows="2" maxlength="300" placeholder="${t('flagNotePh')}">${esc(f.note)}</textarea>
        <div class="reason-grid">
          <button aria-pressed="${f.send}" class="reason-chip ${f.send ? 'on' : ''}" data-action="flagSend" data-value="send">📨 ${t('sendTeam')}</button>
          ${f.send ? `<button aria-pressed="${f.sendNote}" class="reason-chip ${f.sendNote ? 'on' : ''}" data-action="flagSend" data-value="sendNote">📝 ${t('sendNote')}</button>` : ''}
        </div>
        ${f.send ? `<p class="hint small">${t('sendHint')}</p>` : ''}
        <div class="sheet-actions">
          ${f.existed ? `<button class="btn btn-ghost" data-action="unflag">${t('unflag')}</button>` : `<button class="btn btn-ghost" data-action="closeFlag">${t('cancel')}</button>`}
          <button class="btn btn-gold" data-action="saveFlag">⚑ ${t('saveFlag')}</button>
        </div>
        <p class="hint small">${t('flagSkipNote')}</p>
        <details class="correction">
          <summary>${t('correction')}</summary>
          <p>${t('unsent')}</p>
          <pre dir="ltr">${esc(correction(f))}</pre>
          <button class="btn btn-ghost" data-action="copyCorrection">${t('copyCorrection')}</button>
        </details>
      </div>`;
  },
};
