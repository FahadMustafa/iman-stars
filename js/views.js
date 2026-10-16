/* global S, t, tr, esc, pick, dirOf, stars, playerById, curRound, curTurn, byId, QUESTIONS, Storage, Badges,
   POINTS, ROUND_ORDER, ROUND_ICONS, OPTION_SHAPES, MAX_PLAYERS, FLAG_REASONS, FLAG_ICONS, WHEEL, WHEEL_ICONS,
   LIGHTNING_SECONDS, BUZZ, tilePoints, maxBet, ranked, standings, formatDate, canSpeak, answerText, questionText,
   orderScore, buzzLockLeft */
// Every screen is a function returning HTML. Buttons carry data-action, handled in actions.js.

// ---------- shared pieces ----------

function syncChip() {
  if (Storage.needsFamily) return '';
  if (!Storage.online) return `<span class="chip sync off" title="${t('offlineHint')}">📴 ${t('offline')}</span>`;
  if (Storage.pendingCount) return `<button class="chip sync" data-action="syncNow" title="${t('pendingHint')}">⏳ ${Storage.pendingCount}</button>`;
  return '';
}

function topBar(showBack = true, backTo = 'home') {
  const backArrow = S.settings.uiLang === 'ar' ? '→' : '←';
  return `
    <header class="topbar">
      ${showBack ? `<button class="icon-btn" data-action="go" data-to="${backTo}" aria-label="${t('back')}">${backArrow}</button>` : '<span></span>'}
      <div class="topbar-right">
        ${syncChip()}
        <button class="chip" data-action="toggleLang">${S.settings.uiLang === 'ar' ? 'EN' : 'ع'}</button>
        <button class="icon-btn" data-action="toggleSound" aria-label="${t('sound')}">${S.settings.sound ? '🔔' : '🔕'}</button>
      </div>
    </header>`;
}

function gameTop(label) {
  const g = S.game;
  let text = label;
  if (!text) {
    const round = curRound();
    text = `${ROUND_ICONS[round.type]} ${t('roundN', { n: g.r + 1, total: g.rounds.length })} · ${t(`type_${round.type}`)}`;
  }
  return `
    <header class="topbar game-top">
      <button class="icon-btn" data-action="quit" aria-label="${t('quit')}">✕</button>
      <div class="round-label">${text}</div>
      <button class="icon-btn" data-action="toggleSound" aria-label="${t('sound')}">${S.settings.sound ? '🔔' : '🔕'}</button>
    </header>`;
}

function scoreStrip(activeId) {
  const g = S.game;
  return `
    <div class="score-strip">
      ${S.players.map((p) => `
        <div class="score-chip ${p.id === activeId ? 'active' : ''}">
          <span class="avatar">${p.avatar}</span>
          <span class="score-name">${esc(p.name)}</span>
          <b data-score="${p.id}">${g.shown[p.id]}</b>
          ${g.streak[p.id] >= 2 ? `<span class="streak">🔥${g.streak[p.id]}</span>` : ''}
          ${g.jokers[p.id].shield ? '<span class="streak">🛡️</span>' : ''}
        </div>`).join('')}
    </div>`;
}

function seg(action, current, items, extra = '') {
  return `<div class="seg">${items.map(([value, label]) => `
    <button class="seg-btn ${String(current) === String(value) ? 'on' : ''}" data-action="${action}" data-value="${value}" ${extra}>${label}</button>`).join('')}</div>`;
}

const flagBtn = (qid, cls = '') => `<button class="flag-btn ${cls} ${S.review.flags[qid] ? 'on' : ''}" data-action="flag" data-id="${qid}" aria-label="${t('flagQuestion')}" title="${t('flagQuestion')}">⚑</button>`;

function timerBar(withSeconds = false) {
  return `<div class="timer">${withSeconds ? '<span class="timer-secs" id="timerSecs"></span>' : ''}<div class="timer-fill" id="timerFill"></div></div>`;
}

// Live feedback while a family types the code they want.
function codeCheck(code) {
  const n = normCode(code).length;
  return n >= MIN_CODE ? `<span class="good">✓ ${t('obCodeOk')}</span>` : t('obCodeShort', { n, min: MIN_CODE });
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
  loading: () => `<div class="center-screen"><div class="logo spin">🌟</div></div>`,

  // ---------- first-time setup ----------

  welcome: () => `
    <main class="screen narrow onboard">
      <div class="logo">🌟</div>
      <h1 class="hero-title">نجوم الإيمان</h1>
      <p class="hero-sub" lang="en" dir="ltr">Iman Stars</p>
      <p class="tagline">مسابقة العائلة الإسلامية<br><span lang="en" dir="ltr">The family Islamic quiz</span></p>
      <div class="card center">
        <h2>اختر اللغة<br><span lang="en" dir="ltr">Choose a language</span></h2>
        <div class="lang-pick">
          <button class="lang-btn" data-action="onboardLang" data-value="ar"><span>ع</span>العربية</button>
          <button class="lang-btn" data-action="onboardLang" data-value="en" lang="en"><span>A</span>English</button>
        </div>
      </div>
    </main>`,

  familyChoice: () => `
    ${topBar(true, 'welcome')}
    <main class="screen narrow onboard">
      <div class="card center">
        <div class="big-emoji zoom">🏡</div>
        <h1>${t('obWelcome')}</h1>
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
    ${topBar(true, 'familyChoice')}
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
            <input class="name-input code-input" data-input="obCode" value="${esc(o.code)}" maxlength="60" placeholder="${t('obCodePh')}"
              autocomplete="off" autocapitalize="none" spellcheck="false">
            <button type="button" class="icon-btn dice" data-action="onboardSuggest" aria-label="${t('obSuggest')}" title="${t('obSuggest')}">🎲</button>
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
    ${topBar(true, current?.code ? 'home' : 'familyChoice')}
    <main class="screen narrow onboard">
      <form class="card center" data-form="join">
        <div class="big-emoji">🔑</div>
        <h2>${t('obJoinTitle')}</h2>
        <p>${t('obJoinBody')}</p>
        <input class="name-input code-input center" data-input="obJoin" value="${esc(o.joinCode)}" maxlength="60"
          placeholder="${t('obCodePh')}" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="${t('familyCode')}">
        ${current?.code ? `<p class="hint">${t('obSwitchNote', { name: esc(current.name || current.code) })}</p>` : ''}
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
        <div class="code-display" dir="auto">${esc(f.code)}</div>
        <div class="row">
          <button class="btn btn-small btn-ghost" data-action="copyCode">📋 ${t('copyCode')}</button>
          <button class="btn btn-small btn-ghost" data-action="shareJoin">📲 ${t('addDevice')}</button>
        </div>
        <button class="btn btn-big btn-gold btn-glow" data-action="onboardFinish">${t('obStart')} ▶</button>
      </div>
    </main>`;
  },

  home: () => {
    const flags = Object.keys(S.review.flags).length;
    return `
    ${topBar(false)}
    <main class="screen home">
      <div class="logo">🌟</div>
      <h1>${t('title')}</h1>
      <p class="tagline">${t('tagline')}</p>
      ${S.cfg.multiFamily && Storage.family?.name ? `<p class="family-chip">🏡 ${esc(t('familyOf', { name: Storage.family.name }))}</p>` : ''}
      <div class="player-row">
        ${S.players.map((p) => {
          const rank = rankOf(p.name);
          return `
          <button class="player-pill" data-action="profile" data-name="${esc(p.name.trim())}">
            <span class="avatar">${p.avatar}</span>
            <span>${esc(p.name)}</span>
            <small>${stars(p.level)}</small>
            <small class="rank-mini">${rank.icon} ${t(`rank_${rank.id}`)}</small>
          </button>`;
        }).join('')}
      </div>
      <button class="btn btn-big btn-gold btn-glow" data-action="startGame">${t('start')} ▶</button>
      <div class="row quick-row">
        <button class="btn btn-ghost light" data-action="quickGame">⚡ ${t('quickGame')}</button>
        <button class="btn btn-ghost light" data-action="go" data-to="carSetup">🚗 ${t('carMode')}</button>
      </div>
      <div class="menu-grid">
        <button class="btn btn-menu" data-action="go" data-to="players"><span>👥</span>${t('players')}</button>
        <button class="btn btn-menu" data-action="go" data-to="leaderboard"><span>🏆</span>${t('leaderboard')}</button>
        <button class="btn btn-menu" data-action="go" data-to="settings"><span>⚙️</span>${t('settings')}</button>
        <button class="btn btn-menu" data-action="reviewFlagged"><span>📖</span>${t('review')}${flags ? `<i class="badge-count">${flags}</i>` : ''}</button>
      </div>
      <p class="foot">${t('bankCount', { total: QUESTIONS.length })} · ${t('verifiedCount', { n: verifiedTotal(), total: QUESTIONS.length })}</p>
      ${S.installPrompt ? `<button class="link-btn" data-action="install">📲 ${t('install')}</button>` : ''}
    </main>`;
  },

  players: () => `
    ${topBar(!S.onboard.onboarding)}
    <main class="screen">
      <h1>${S.onboard.onboarding ? t('obWhoPlays') : t('players')}</h1>
      <p class="hint">${t('playersHint')}</p>
      <div class="player-list">
        ${S.players.map((p) => `
          <div class="card player-card">
            <button class="avatar-btn" data-action="cycleAvatar" data-id="${p.id}" aria-label="${t('changeAvatar')}">${p.avatar}</button>
            <div class="player-fields">
              <input class="name-input" data-input="name" data-id="${p.id}" value="${esc(p.name)}" maxlength="16" aria-label="${t('name')}">
              <div class="field-row">
                ${seg('setLevel', p.level, [[1, stars(1)], [2, stars(2)], [3, stars(3)]], `data-id="${p.id}"`)}
                <span class="level-name">${t(`level${p.level}`)}</span>
              </div>
              <div class="field-row">
                <span class="field-label">${t('questionLang')}</span>
                ${seg('setPlayerLang', p.lang, [['ar', 'العربية'], ['en', 'English']], `data-id="${p.id}"`)}
              </div>
            </div>
            ${S.players.length > 2 ? `<button class="icon-btn remove" data-action="removePlayer" data-id="${p.id}" aria-label="${t('remove')}">🗑</button>` : ''}
          </div>`).join('')}
      </div>
      ${S.players.length < MAX_PLAYERS ? `<button class="btn btn-ghost" data-action="addPlayer">+ ${t('addPlayer')}</button>` : ''}
      ${S.onboard.onboarding ? `<div class="stack"><button class="btn btn-big btn-gold btn-glow" data-action="onboardPlayersDone">${t('next')} ▶</button></div>` : ''}
    </main>`,

  settings: () => {
    const s = S.settings;
    const onOff = (key) => seg('setSetting', s[key], [[true, t('on')], [false, t('off')]], `data-key="${key}"`);
    return `
    ${topBar()}
    <main class="screen">
      <h1>${t('settings')}</h1>
      <div class="card settings">
        <div class="setting"><div><b>${t('uiLang')}</b></div>${seg('setSetting', s.uiLang, [['ar', 'العربية'], ['en', 'English']], 'data-key="uiLang"')}</div>
        <div class="setting"><div><b>${t('sound')}</b><small>${t('soundHint')}</small></div>${onOff('sound')}</div>
        <div class="setting"><div><b>${t('vibrate')}</b><small>${t('vibrateHint')}</small></div>${onOff('vibrate')}</div>
        <div class="setting"><div><b>${t('timer')}</b><small>${t('timerHint')}</small></div>${onOff('timer')}</div>
        <div class="setting"><div><b>${t('readAloud')}</b><small>${t('readAloudHint')}</small></div>${onOff('readAloud')}</div>
        <div class="setting"><div><b>${t('surprises')}</b><small>${t('surprisesHint')}</small></div>${onOff('surprises')}</div>
        <div class="setting"><div><b>${t('perRound')}</b><small>${t('perRoundHint')}</small></div>${seg('setSetting', s.perRound, [[1, '1'], [2, '2'], [3, '3']], 'data-key="perRound"')}</div>
        <div class="setting column"><div><b>${t('roundsSetting')}</b><small>${t('roundsHint')}</small></div>
          <div class="round-toggles">${ROUND_ORDER.map((type) => `
            <button class="round-toggle ${s.rounds.includes(type) ? 'on' : ''}" data-action="toggleRound" data-value="${type}">
              <span>${ROUND_ICONS[type]}</span>${t(`type_${type}`)}</button>`).join('')}</div>
        </div>
        <div class="setting"><div><b>${t('verifiedOnly')}</b><small>${t('verifiedOnlyHint')}</small></div>${onOff('verifiedOnly')}</div>
      </div>
      <h2 class="section-title">${t('dataTitle')}</h2>
      <div class="card settings">
        <div class="setting"><div><b>${t('syncStatus')}</b><small>${Storage.online ? (Storage.pendingCount ? t('pendingHint') : t('syncedHint')) : t('offlineHint')}</small></div>
          <button class="btn btn-small btn-ghost" data-action="syncNow">↻ ${t('syncNow')}</button></div>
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
        <div class="setting"><div><b>${t('familyCode')}</b><div class="code-display small" dir="auto">${esc(Storage.family.code)}</div></div>
          <button class="btn btn-small btn-ghost" data-action="copyCode">📋 ${t('copyCode')}</button></div>
        <div class="setting"><div><b>${t('addDevice')}</b><small>${t('addDeviceHint')}</small></div>
          <button class="btn btn-small btn-gold" data-action="shareJoin">📲 ${t('shareLink')}</button></div>
        <div class="setting"><div><b>${t('inviteFamily')}</b><small>${t('inviteFamilyHint')}</small></div>
          <button class="btn btn-small btn-ghost" data-action="inviteFamily">✉️ ${t('shareLink')}</button></div>
        <div class="setting"><div><b>${t('leaveFamily')}</b><small>${t('leaveFamilyHint')}</small></div>
          <button class="btn btn-small btn-ghost danger-text" data-action="leaveFamily">${t('leave')}</button></div>
      </div>` : ''}
    </main>`;
  },

  leaderboard: () => {
    const rows = standings();
    const medals = ['🥇', '🥈', '🥉'];
    const games = [...S.history].reverse().slice(0, 30);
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
                <tr class="clickable" data-action="profile" data-name="${esc(r.name)}">
                  <td class="medal">${medals[i] || i + 1}</td>
                  <td class="who-cell"><span class="avatar">${r.avatar}</span>${esc(r.name)} <small>${rankOf(r.name).icon}</small></td>
                  <td><b>${r.wins}</b></td><td>${r.games}</td><td>${r.points}</td><td>${r.best}</td>
                  <td>${r.answered ? Math.round((r.correct / r.answered) * 100) : 0}%</td>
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
                    ${(game.winners || []).includes(p.name) ? '👑' : ''}${p.avatar} ${esc(p.name)} <b>${p.score}</b>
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
    ${topBar(true, 'leaderboard')}
    <main class="screen narrow">
      <div class="card center profile-head">
        <div class="big-avatar still">${avatar}</div>
        <h1>${esc(name)}</h1>
        <p class="rank-title">${rank.icon} ${t(`rank_${rank.id}`)}</p>
        <div class="xp"><div class="xp-fill" style="width:${Math.round(rank.progress * 100)}%"></div></div>
        <p class="hint">${rank.next ? t('toNextRank', { n: rank.next.at - s.points, rank: `${rank.next.icon} ${t(`rank_${rank.next.id}`)}` }) : t('maxRank')}</p>
        <div class="stat-grid">
          <div><b>${s.games}</b><small>${t('games')}</small></div>
          <div><b>${s.wins}</b><small>${t('wins')}</small></div>
          <div><b>${s.points}</b><small>${t('totalPoints')}</small></div>
          <div><b>${pct(s.correct, s.answered)}%</b><small>${t('accuracy')}</small></div>
          <div><b>${s.bestStreak}</b><small>${t('bestStreak')}</small></div>
          <div><b>${s.steals}</b><small>${t('steals')}</small></div>
        </div>
      </div>
      <h2 class="section-title">🏅 ${t('badges')} <small>${badges.length} / ${Badges.LIST.length}</small></h2>
      <div class="badge-grid">
        ${Badges.LIST.map((b) => `
          <div class="badge ${have.has(b.id) ? 'got' : ''}">
            <span class="badge-icon">${b.icon}</span>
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
            <span class="bar-name">${Badges.CAT_ICONS[cat]} ${t(`cat_${cat}`)}</span>
            <div class="bar"><div class="bar-fill" style="width:${Math.min(100, (c / Badges.CAT_GOAL) * 100)}%"></div></div>
            <small class="mastery-num">${c} ✓${a ? ` · ${pct(c, a)}%` : ''}</small>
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
        <p class="source">📖 ${esc(q.source[lang])}</p>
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
        if (q.level < 3) out.push(`<button class="btn btn-small btn-ghost" data-action="moveLevel" data-id="${q.id}" data-value="${q.level + 1}">⬆ ${t('makeHarder')}</button>`);
        if (q.level > 1) out.push(`<button class="btn btn-small btn-ghost" data-action="moveLevel" data-id="${q.id}" data-value="${q.level - 1}">⬇ ${t('makeEasier')}</button>`);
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
          <button class="btn btn-ghost" data-action="playUnverified">${t('playAnyway')}</button>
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
        <div class="big-emoji zoom">${ROUND_ICONS[round.type]}</div>
        <p class="round-kicker">${isFinal ? t('finalRound') : t('roundN', { n: S.game.r + 1, total: S.game.rounds.length })}</p>
        <h1>${t(`type_${round.type}`)}</h1>
        <p class="rules">${t(`rules_${round.type}`)}</p>
        ${round.type === 'wager' ? `<p class="wager-cat">${t('wagerCategory')}: <b>${t(`cat_${round.cat}`)}</b></p>` : ''}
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
        <p class="hint">${type === 'lightning' ? t('lightningTurn', { s: LIGHTNING_SECONDS[p.level] }) : t('questionN', { n: S.game.t + 1, total: curRound().turns.length })}</p>
        <div class="big-avatar">${p.avatar}</div>
        <h1>${t('yourTurn', { name: esc(p.name) })}</h1>
        <p class="level-name">${stars(p.level)} ${t(`level${p.level}`)}</p>
        ${turn.golden ? `<p class="golden-banner">✨ ${t('goldenQuestion')} ✨</p>` : ''}
        ${type === 'wager' ? `<p class="wager-cat">🎲 ${t('yourBet')}: <b>${S.game.bets[p.id]}</b>${jokers.shield ? ` · 🛡️ ${t('shieldReady')}` : ''}</p>` : `
        <button class="joker ${turn.double ? 'armed' : ''}" data-action="toggleDouble" ${doubleAvailable ? '' : 'disabled'}>
          <span class="joker-icon">×2</span>
          <span>${turn.double ? t('doubleArmed') : doubleAvailable ? t('useDouble') : t('doubleUsed')}</span>
        </button>`}
        <button class="btn btn-big btn-gold btn-glow" data-action="ready">${t('ready')}</button>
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
      <h2 class="board-title">${p.avatar} ${t('pickTile', { name: esc(p.name) })}</h2>
      <div class="board-grid" style="grid-template-columns: auto repeat(${cols.length}, 1fr)">
        <div></div>
        ${cols.map((c) => `<div class="board-cat">${t(`cat_${c.cat}`)}</div>`).join('')}
        ${[0, 1, 2].map((r) => `
          <div class="board-level">${stars(r + 1)}</div>
          ${cols.map((c, ci) => {
            const tile = c.tiles[r];
            if (!tile.qid || tile.used) return `<div class="tile done">${tile.used ? '✓' : ''}</div>`;
            return `<button class="tile lvl-${tile.level}" data-action="pickTile" data-col="${ci}" data-row="${r}">${tilePoints(tile.level, p.level)}</button>`;
          }).join('')}`).join('')}
      </div>
      <p class="hint">${t('boardHint')}</p>
    </main>`;
  },

  wager: () => {
    const g = S.game;
    const round = curRound();
    return `
    ${gameTop()}
    <main class="screen narrow">
      <div class="card center">
        <div class="big-emoji">🎲</div>
        <h1>${t('placeBets')}</h1>
        <p class="wager-cat">${t('wagerCategory')}: <b>${t(`cat_${round.cat}`)}</b></p>
        <div class="bets">
          ${S.players.map((p) => `
            <div class="bet-row">
              <span class="bar-name"><span class="avatar">${p.avatar}</span>${esc(p.name)}${g.jokers[p.id].shield ? ' 🛡️' : ''}</span>
              <input type="range" min="0" max="${maxBet(p.id)}" step="5" value="${g.bets[p.id]}" data-input="bet" data-id="${p.id}" aria-label="${t('yourBet')}">
              <b class="bet-value" id="bet-${p.id}">${g.bets[p.id]}</b>
            </div>`).join('')}
        </div>
        <p class="hint">${t('betHint')}</p>
        <button class="btn btn-big btn-gold" data-action="go" data-to="pass">${t('lockBets')}</button>
      </div>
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
    const showTimer = !stealing && S.settings.timer && !rv;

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

    const fiftyAvailable = !stealing && !rv && !['tf', 'order'].includes(q.type) && g.jokers[turn.pid].fifty && turn.eliminated.length === 0;
    return `
    ${gameTop()}
    ${scoreStrip(p.id)}
    <main class="screen">
      ${showTimer ? timerBar() : '<div class="timer-space"></div>'}
      <div class="card q-card ${turn.golden && !stealing ? 'golden' : ''}" dir="${dirOf(lang)}" lang="${lang}">
        <div class="q-head">
          <span class="tag">${p.avatar} ${esc(p.name)}${stealing ? ` · 🙋 ${tr(lang, 'stealing')}` : ''}</span>
          <span class="tag">${tr(lang, `cat_${q.cat}`)}</span>
          ${turn.double && !stealing ? '<span class="tag gold">×2</span>' : ''}
          ${turn.golden && !stealing ? `<span class="tag gold">✨ ${tr(lang, 'golden')}</span>` : ''}
          ${canSpeak(lang) ? `<button class="icon-btn small" data-action="readAloud" aria-label="${tr(lang, 'readAloud')}">🔊</button>` : ''}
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
          ${others.map((o) => `<button class="steal-btn" data-action="steal" data-id="${o.id}"><span class="avatar">${o.avatar}</span>${esc(o.name)}</button>`).join('')}
        </div>
        <button class="btn btn-ghost" data-action="noSteal">${t('showAnswer')}</button>
      </div>
    </main>`;
  },

  feedback: () => {
    const turn = curTurn();
    const q = byId[turn.qid];
    const p = playerById(turn.pid);
    const lang = p.lang;
    const res = turn.result;
    const stealer = turn.steal && playerById(turn.steal.pid);
    const earned = turn.earned || {};

    let banner;
    if (res.correct) {
      banner = `
        <div class="big-emoji pop">${turn.golden ? '💛' : '🌟'}</div>
        <h1 class="good">${t('correct', { name: esc(p.name) })}</h1>
        <p class="points pop">+${earned.points}${earned.bonus ? ` <span class="bonus">+${earned.bonus} 🔥 ${t('streakBonus')}</span>` : ''}</p>
        ${turn.golden ? `<p class="golden-banner">✨ ${t('goldenWin')} ✨</p>` : ''}`;
    } else if (stealer) {
      banner = turn.steal.correct
        ? `<div class="big-emoji pop">🙋</div><h1 class="good">${t('stealSuccess', { name: esc(stealer.name) })}</h1><p class="points pop">+${POINTS.steal}</p>`
        : `<div class="big-emoji">🤲</div><h1>${t('stealFail')}</h1>`;
    } else if (earned.partial) {
      banner = `<div class="big-emoji pop">👍</div><h1>${t('almost')}</h1><p class="points">+${earned.points}</p>`;
    } else {
      banner = `<div class="big-emoji">🤲</div><h1>${res.timeout ? t('timeUp') : t('niceTry')}</h1>`;
      if (curRound().type === 'wager' && earned.points) {
        banner += earned.shielded ? `<p class="points">🛡️ ${t('shieldSaved')}</p>` : `<p class="points lost">−${earned.points}</p>`;
      }
    }

    const answerBlock = q.type === 'order'
      ? `<ol class="order-answer">${q.items[lang].map((it, i) => `<li class="${(res.value || [])[i] === i ? 'right' : ''}">${esc(it)}</li>`).join('')}</ol>`
      : `<b>${esc(answerText(q, lang))}</b>`;

    return `
    ${gameTop()}
    ${scoreStrip(null)}
    <main class="screen narrow">
      <div class="card center feedback">
        ${banner}
        <div class="answer-box" dir="${dirOf(lang)}" lang="${lang}">
          <small>${tr(lang, 'theAnswer')}</small>
          ${answerBlock}
        </div>
      </div>
      <div class="card did-you-know" dir="${dirOf(lang)}" lang="${lang}">
        <h3>💡 ${tr(lang, 'didYouKnow')}</h3>
        <p>${esc(q.explain[lang])}</p>
        <p class="source">📖 ${esc(q.source[lang])}</p>
        ${S.review.verified[q.id] ? '' : `<p class="unverified-note">${tr(lang, 'unverifiedNote')}</p>`}
      </div>
      <div class="feedback-actions">
        <button class="btn btn-big btn-gold" data-action="nextTurn">${t('next')} ▶</button>
        <button class="flag-link ${S.review.flags[q.id] ? 'on' : ''}" data-action="flag" data-id="${q.id}">⚑ ${S.review.flags[q.id] ? t('flaggedEdit') : t('reportQuestion')}</button>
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
      ${timerBar(true)}
      <div class="card q-card bolt ${flash ? `flash-${flash}` : ''}" dir="${dirOf(lang)}" lang="${lang}">
        <div class="q-head">
          <span class="tag">⚡ #${turn.log.length + 1}</span>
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
        <span class="good">✓ ${turn.right}</span>
        <span class="bad">✗ ${turn.wrong}</span>
        ${turn.run >= 2 ? `<span class="hot">🔥 ${turn.run}</span>` : ''}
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
        <h1>${t('lightningDone', { name: esc(p.name), n: turn.right })}</h1>
        <p class="points pop">+${turn.points}</p>
      </div>
      <div class="card bolt-log" dir="${dirOf(lang)}" lang="${lang}">
        ${turn.log.map((l) => {
          const q = byId[l.qid];
          return `<div class="bolt-row ${l.correct ? 'right' : 'wrong'}">
            <span class="bolt-mark">${l.correct ? '✓' : '✗'}</span>
            <span class="bolt-text">${esc(q.q[lang])} <b>${tr(lang, q.answer ? 'true' : 'false')}</b>
              ${l.correct ? '' : `<small>${esc(q.explain[lang])}</small>`}</span>
            ${flagBtn(q.id, 'small')}
          </div>`;
        }).join('') || `<p class="hint">${t('noAnswers')}</p>`}
      </div>
      <div class="feedback-actions">
        <button class="btn btn-big btn-gold" data-action="nextTurn">${t('next')} ▶</button>
      </div>
    </main>`;
  },

  buzz: () => {
    const g = S.game;
    const turn = curTurn();
    const q = byId[turn.qid];
    const langs = langsInPlay();
    const [main, ...more] = langs;
    const buzzed = turn.buzzed && playerById(turn.buzzed);
    const res = turn.result;
    const optionCls = (i) => {
      if (res) return i === q.answer ? 'right' : turn.eliminated.includes(i) ? 'out' : 'dim';
      return turn.eliminated.includes(i) ? 'out' : '';
    };
    const winner = res?.pid && playerById(res.pid);
    return `
    ${gameTop()}
    ${scoreStrip(buzzed?.id || winner?.id)}
    <main class="screen buzz-screen">
      ${res ? '<div class="timer-space"></div>' : timerBar(true)}
      <div class="card q-card" dir="${dirOf(main)}" lang="${main}">
        <div class="q-head">
          <span class="tag">🛎️ ${t('questionN', { n: g.t + 1, total: curRound().turns.length })}</span>
          <span class="tag">${stars(q.level)}</span>
          <span class="tag">${tr(main, `cat_${q.cat}`)}</span>
          ${flagBtn(q.id)}
        </div>
        <h2 class="q-text">${esc(q.q[main])}</h2>
        ${more.map((l) => `<p class="q-alt" dir="${dirOf(l)}" lang="${l}">${esc(q.q[l])}</p>`).join('')}
      </div>
      <div class="options" dir="${dirOf(main)}" lang="${main}">
        ${turn.order.map((i, pos) => `
          <button class="option opt-${pos} ${optionCls(i)}" data-action="buzzAnswer" data-value="${i}" ${buzzed && !turn.eliminated.includes(i) ? '' : 'disabled'}>
            <span class="shape">${OPTION_SHAPES[pos]}</span><span>${esc(q.options[main][i])}${more.map((l) => `<small class="opt-alt" lang="${l}">${esc(q.options[l][i])}</small>`).join('')}</span>
          </button>`).join('')}
      </div>
      ${res ? `
        <div class="card center feedback buzz-result">
          ${winner ? `<div class="big-emoji pop">${winner.avatar}</div><h1 class="good">${t('buzzWin', { name: esc(winner.name) })}</h1><p class="points pop">+${POINTS.buzz}</p>`
            : `<div class="big-emoji">🤲</div><h1>${t('buzzNobody')}</h1>`}
          <div class="answer-box" dir="${dirOf(main)}" lang="${main}"><small>${tr(main, 'theAnswer')}</small><b>${esc(q.options[main][q.answer])}</b></div>
          <p class="explain-small" dir="${dirOf(main)}" lang="${main}">💡 ${esc(q.explain[main])}</p>
          <button class="btn btn-big btn-gold" data-action="nextTurn">${t('next')} ▶</button>
        </div>` : `
        <div class="buzz-dock">
        <p class="buzz-status">${buzzed ? `🛎️ ${t('buzzAnswerNow', { name: esc(buzzed.name) })}` : turn.wrongFlash ? t('buzzAgain') : t('buzzTap')}</p>
        <div class="buzz-pads pads-${S.players.length}">
          ${S.players.map((p) => {
            const lock = buzzLockLeft(turn, p);
            const out = turn.out.includes(p.id);
            const state = out ? 'out' : turn.buzzed === p.id ? 'active' : turn.buzzed ? 'wait' : lock ? 'locked' : 'ready';
            return `<button class="buzz-pad ${state}" data-buzz="${p.id}" ${state === 'ready' ? '' : 'disabled'}
              style="--lock:${lock}ms"><span class="avatar">${p.avatar}</span><b>${esc(p.name)}</b>
              ${state === 'locked' ? `<i class="lock-bar"></i><small>${stars(p.level)}</small>` : ''}${out ? '<small>✗</small>' : ''}</button>`;
          }).join('')}
        </div>
        ${!turn.unlocked && !turn.buzzed ? `<p class="hint small">${t('buzzHeadStart')}</p>` : ''}
        </div>`}
    </main>`;
  },

  roundEnd: () => {
    const rows = ranked();
    const top = Math.max(1, ...rows.map((r) => r.score));
    const wheel = S.settings.surprises;
    return `
    ${gameTop()}
    <main class="screen narrow">
      <div class="card center">
        <div class="big-emoji">📊</div>
        <h1>${t('roundOver', { n: S.game.r + 1 })}</h1>
        <div class="bars">
          ${rows.map((r, i) => `
            <div class="bar-row">
              <span class="bar-name">${i === 0 && r.score > 0 ? '👑' : ''}<span class="avatar">${r.avatar}</span>${esc(r.name)}</span>
              <div class="bar"><div class="bar-fill grow" style="--w:${(r.score / top) * 100}%"></div></div>
              <b>${r.score}</b>
            </div>`).join('')}
        </div>
        ${wheel ? `<button class="btn btn-big btn-gold btn-glow" data-action="openWheel">🎡 ${t('wheelCta')}</button>
          <button class="link-btn dark" data-action="nextRound">${t('skipWheel')}</button>`
          : `<button class="btn btn-big btn-gold" data-action="nextRound">${t('nextRound')}</button>`}
      </div>
    </main>`;
  },

  wheel: () => {
    const g = S.game;
    const w = g.wheel;
    const p = playerById(w.pid);
    const slice = 360 / WHEEL.length;
    return `
    ${gameTop()}
    ${scoreStrip(p.id)}
    <main class="screen narrow">
      <div class="card center">
        <h1>🎡 ${t('wheelTitle', { name: esc(p.name) })}</h1>
        <p class="hint">${t('wheelHint')}</p>
        <div class="wheel-wrap">
          <div class="wheel-pointer">▼</div>
          <div class="wheel" id="wheel" style="transform: rotate(${w.angle}deg)">
            ${WHEEL.map((seg, i) => `<span class="wheel-label" style="--a:${i * slice + slice / 2}deg">${WHEEL_ICONS[seg.id]}</span>`).join('')}
          </div>
          <button class="wheel-hub" data-action="spin" ${w.spinning || w.result ? 'disabled' : ''}>${p.avatar}</button>
        </div>
        ${w.result ? `
          <div class="wheel-result pop" id="wheelResult">
            <b dir="ltr">${WHEEL_ICONS[w.result.id]}</b>
            <p>${t(`prize_${w.result.id}`, { name: esc(p.name) })}</p>
          </div>
          <button class="btn btn-big btn-gold" data-action="nextRound">${t('nextRound')} ▶</button>`
          : `<button class="btn btn-big btn-gold btn-glow" data-action="spin" ${w.spinning ? 'disabled' : ''}>${t('spin')}</button>`}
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
            <div class="podium-avatar">${r.avatar}</div>
            <div class="podium-name">${esc(r.name)}</div>
            <div class="podium-block ${height[Math.min(r.rank, 3)]}">
              <span class="podium-rank">${['🥇', '🥈', '🥉'][Math.min(r.rank, 3) - 1]}</span>
              <b>${r.score}</b>
            </div>
          </div>`).join('')}
      </div>
      <div class="champ-wrap">
        <h1 class="champ">${t('champion')}</h1>
        <p class="winner-names">${rows.filter((r) => r.rank === 1).map((r) => `${r.avatar} ${esc(r.name)}`).join(' & ')}</p>
      </div>
      ${rows.length > 3 ? `<div class="card others">${rows.slice(3).map((r) => `<div class="bar-row"><span class="bar-name"><span class="avatar">${r.avatar}</span>${esc(r.name)}</span><b>${r.score}</b></div>`).join('')}</div>` : ''}
      <div id="unlocks">${g.unlocked ? VIEWS.unlocks(g.unlocked) : ''}</div>
      <p class="hint light">${t('barakallah')}</p>
      <div class="stack">
        <button class="btn btn-big btn-gold" data-action="playAgain">${t('playAgain')}</button>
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
          <span class="avatar">${u.player.avatar}</span>
          <div>
            <b>${esc(u.player.name)}</b>
            ${u.rankUp ? `<div class="unlock-rank">${t('rankUp', { rank: `${u.rankUp.icon} ${t(`rank_${u.rankUp.id}`)}` })}</div>` : ''}
            <div class="unlock-badges">${u.badges.map((b) => `<span class="badge-chip">${b.icon} ${b.cat ? t('badge_cat', { cat: t(`cat_${b.cat}`) }) : t(`badge_${b.id}`)}</span>`).join('')}</div>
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
          ${S.players.map((p) => `<div class="player-pill dark"><span class="avatar">${p.avatar}</span><span>${esc(p.name)}</span></div>`).join('')}
        </div>
        <button class="btn btn-big btn-gold btn-glow" data-action="startCar">${t('letsGo')}</button>
      </div>
    </main>`,

  car: () => {
    const g = S.game;
    const c = g.car.cur;
    const q = byId[c.qid];
    const lang = S.settings.uiLang;
    let body;
    if (q.type === 'who') {
      body = `<h2 class="q-text">${t('whoAmI')}</h2>
        <ol class="clue-list">${q.clues[lang].slice(0, c.revealed ? 3 : c.cluesShown).map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
        ${!c.revealed && c.cluesShown < 3 ? `<button class="btn btn-small btn-ghost" data-action="carClue">💡 ${t('nextClue')}</button>` : ''}`;
    } else {
      body = `<h2 class="q-text">${esc(q.q[lang])}</h2>`;
    }
    if (q.type === 'tf') body += `<p class="car-options">${t('true')} / ${t('false')}?</p>`;
    if (q.type === 'mcq' || q.type === 'who') {
      body += `<ol class="car-options" type="A">${c.order.map((i) => `<li class="${c.revealed && i === q.answer ? 'right' : ''}">${esc(q.options[lang][i])}</li>`).join('')}</ol>`;
    }
    if (q.type === 'order') body += `<ul class="car-options">${c.order.map((i) => `<li>${esc(q.items[lang][i])}</li>`).join('')}</ul>`;
    return `
    ${gameTop(`🚗 ${t('carMode')} · ${g.car.asked.length}`)}
    ${scoreStrip(null)}
    <main class="screen narrow">
      <div class="card q-card car-card">
        <div class="q-head">
          <span class="tag">${stars(q.level)}</span>
          <span class="tag">${t(`cat_${q.cat}`)}</span>
          ${flagBtn(q.id)}
        </div>
        ${body}
      </div>
      ${c.revealed ? `
        <div class="card did-you-know">
          <div class="answer-box"><small>${t('theAnswer')}</small><b>${esc(answerText(q, lang))}</b></div>
          <p>${esc(q.explain[lang])}</p>
          <p class="source">📖 ${esc(q.source[lang])}</p>
        </div>
        <p class="steal-title center">${t('whoGotIt')}</p>
        <div class="steal-grid">
          ${S.players.map((p) => `<button class="steal-btn ${c.got.includes(p.id) ? 'picked' : ''}" data-action="carGot" data-id="${p.id}"><span class="avatar">${p.avatar}</span>${esc(p.name)}${c.got.includes(p.id) ? ' ✓' : ''}</button>`).join('')}
        </div>
        <div class="stack">
          <button class="btn btn-big btn-gold" data-action="carNext">${t('next')} ▶</button>
          <button class="link-btn" data-action="carFinish">🏁 ${t('carFinish')}</button>
        </div>` : `
        <div class="stack"><button class="btn btn-big btn-gold btn-glow" data-action="carReveal">👀 ${t('showTheAnswer')}</button></div>`}
    </main>`;
  },

  flagSheet: () => {
    const f = S.flagging;
    const q = byId[f.qid];
    const lang = S.settings.uiLang;
    return `
      <div class="sheet-backdrop" data-action="closeFlag"></div>
      <div class="sheet-panel" role="dialog" aria-modal="true" aria-label="${t('flagQuestion')}">
        <div class="sheet-grip"></div>
        <h3>⚑ ${t('flagQuestion')}</h3>
        <p class="sheet-q" dir="${dirOf(lang)}">${esc(questionText(q, lang))} <span class="tag">${q.id}</span></p>
        <p class="hint">${t('flagWhy')}</p>
        <div class="reason-grid">
          ${FLAG_REASONS.map((r) => `<button class="reason-chip ${f.reasons.includes(r) ? 'on' : ''}" data-action="flagReason" data-value="${r}">${FLAG_ICONS[r]} ${t(`flag_${r}`)}</button>`).join('')}
        </div>
        <textarea class="flag-input" data-input="flagNote" rows="2" maxlength="300" placeholder="${t('flagNotePh')}">${esc(f.note)}</textarea>
        <div class="sheet-actions">
          ${f.existed ? `<button class="btn btn-ghost" data-action="unflag">${t('unflag')}</button>` : `<button class="btn btn-ghost" data-action="closeFlag">${t('cancel')}</button>`}
          <button class="btn btn-gold" data-action="saveFlag">⚑ ${t('saveFlag')}</button>
        </div>
        <p class="hint small">${t('flagSkipNote')}</p>
      </div>`;
  },
};
