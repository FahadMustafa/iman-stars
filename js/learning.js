// The shared sky, discussion cards and private revision all use the same history.
Object.assign(I18N.ar, {
  familyResults: 'أجبتم إجابة صحيحة عن {right} من {count} من الأسئلة معًا.',
  sharedScreen: 'ستظهر أسئلتك على الشاشة المشتركة. لا تؤثر المراجعة على نقاطك.',
  revisit: 'راجع معي', noRevision: 'لا توجد أسئلة تحتاج إلى مراجعة الآن.',
  mastered: 'تذكّرتها', later: 'أراجعها لاحقًا', learned: 'أكملتم جلسة التعلّم!',
  sessionTopic: 'موضوع الأسئلة', learnMore: 'ابدؤوا جلسة تعلّم', saveProgress: 'حفظ التقدّم',
  practiceDone: 'أحسنتم! انتهت المراجعة.', noPool: 'لا توجد أسئلة متاحة لهذا الاختيار. جرّبوا قسمًا آخر أو راجعوا الإعدادات.',
  familyCorrect: 'إجابات صحيحة: {n}', familyJoined: 'شكرًا لمشاركتك!', familyRescue: 'اغتنمت فرصة للإجابة!',
});
Object.assign(I18N.en, {
  familyResults: 'Together you answered {right} of {count} questions correctly.',
  sharedScreen: 'Anyone looking at the screen can see your practice questions. Your score stays the same.',
  revisit: 'Practise again', noRevision: 'You’re all caught up.',
  mastered: 'I remembered', later: 'Try again later', learned: 'You finished your learning session!',
  sessionTopic: 'Question topic', learnMore: 'Start learning', saveProgress: 'Save progress',
  practiceDone: 'Well done! Practice complete.', noPool: 'No matching questions. Try another topic or check your settings.',
  familyCorrect: '{n} correct', familyJoined: 'Thanks for joining in!', familyRescue: 'You answered a second chance!',
});

// Detect changed material before showing an old result. This is a change detector, not an approval.
function revisionOf(q) {
  let hash = 0;
  const content = reviewContent(q);
  for (let i = 0; i < content.length; i++) hash = (Math.imul(31, hash) + content.charCodeAt(i)) | 0;
  return hash.toString(36);
}

function outcome(id, state, pid) {
  const q = byId[id];
  return { id, cat: q.cat, revision: revisionOf(q), state, player: S.players.findIndex((p) => p.id === pid) };
}

function gameOutcomes(g) {
  if (g.car) return g.car.outcomes || [];
  const result = [];
  for (const round of g.rounds) {
    for (const turn of round.turns) {
      if (turn.log) {
        for (const l of turn.log) result.push(outcome(l.qid, l.correct ? 'correct' : 'miss', turn.pid));
      } else if (turn.result && turn.qid) {
        const state = turn.result.correct ? 'correct' : turn.steal?.correct ? 'rescued'
          : turn.earned?.partial ? 'partial' : turn.result.timeout ? 'timeout' : 'miss';
        result.push(outcome(turn.qid, state, turn.pid));
      }
    }
  }
  return result;
}

function currentQuestion(o) {
  const q = o && byId[o.id];
  return q && q.id === o.id && isUsable(q) && o.revision === revisionOf(q);
}

function revisit(name) {
  const due = new Set();
  const practised = S.players.find(p => p.name === name)?.practised || {};
  for (const game of S.history) {
    if (!game) continue;
    const personal = Array.isArray(game.outcomes) && game.players?.filter(p => p.name === name).length === 1;
    for (const o of personal ? game.outcomes : []) {
      if (!o || !Number.isInteger(o.player) || o.player < 0 || game.players?.[o.player]?.name !== name || !currentQuestion(o)) continue;
      if (o.state === 'correct') due.delete(o.id);
      else if (['miss','rescued','partial','timeout'].includes(o.state)) due.add(o.id);
    }
    for (const id of due) if (game.id && practised[id] === game.id) due.delete(id);
  }
  return [...due].reverse().slice(0, 5);
}

function skyTotals() {
  const counts = Object.fromEntries(Badges.CATS.map(cat => [cat, 0]));
  const seen = new Set();
  let earlier = 0;
  for (const game of S.history.filter(Boolean).sort((a,b) => String(a.date).localeCompare(String(b.date)) || String(a.id).localeCompare(String(b.id)))) {
    const key = game.id || game.date;
    if (!key || seen.has(key) || game.mode === 'practice') continue;
    const ids = Array.isArray(game.outcomes) ? game.outcomes.map(o => o?.id).filter(id => Object.hasOwn(byId,id)) : game.qids || [];
    if (!Array.isArray(ids) || !ids.length && !game.players?.some(p => p.answered > 0)) continue;
    seen.add(key);
    const freq = {};
    for (const id of new Set(ids || [])) {
      const cat = byId[id]?.cat;
      if (Object.hasOwn(counts, cat)) freq[cat] = (freq[cat] || 0) + 1;
    }
    const top = Object.keys(freq).sort((a,b) => freq[b] - freq[a] || counts[a] - counts[b] || Badges.CATS.indexOf(a) - Badges.CATS.indexOf(b))[0];
    if (top) counts[top]++;
    else earlier++;
  }
  return { counts, total: seen.size, earlier };
}

function familySky() {
  const { counts, total, earlier } = skyTotals();
  const paths = [
    '8,22 26,14 50,21 74,14 92,22 74,44 50,51 26,44',
    '9,42 27,27 39,38 57,10 75,34 91,19',
    '11,38 29,14 61,11 88,24 74,46 48,43 45,24',
    '10,21 27,24 35,14 50,22 65,14 73,24 90,21 50,52',
    '15,32 37,25 50,7 63,25 85,32 63,39 50,56 37,39',
    '12,40 30,38 30,22 50,8 70,22 70,38 88,40',
    '9,51 19,28 43,35 51,19 66,28 76,10 89,14',
    '8,32 28,10 49,31 72,10 92,32 72,50 49,31 28,50',
    '12,46 24,22 38,28 57,9 69,30 79,23 87,46',
  ];
  return `${topBar()}<main class="screen star-map">
    <h1>${t('ourSky')}</h1>
    <p class="hint">${t('skyBlurb')}</p>
    <p class="star-total"><img src="icons/star.svg" alt=""> ${t('skyCount')} · ${total}</p>
    <div class="constellations">${Badges.CATS.map((cat,i) => {
      const points = paths[i].split(' ');
      const count = counts[cat];
      return `<div class="constellation">
        <svg aria-hidden="true" viewBox="0 0 100 64">
          <polyline points="${paths[i]}" fill="none" stroke="#6ea7ac" stroke-width=".8" stroke-dasharray="2 2"/>
          ${points.map((point, j) => {
            const [x,y] = point.split(',').map(Number);
            return j < (count ? 1 + (count-1) % points.length : 0) ? `<image x="${x-7}" y="${y-7}" width="14" height="14" href="icons/star.svg"/>` :
              `<circle cx="${x}" cy="${y}" r="2.4" fill="#a5cbcf"/>`;
          }).join('')}
        </svg>
        <span>${t('cat_'+cat)} <b>${count}</b></span>
      </div>`;
    }).join('')}</div>
    ${earlier ? `<p class="hint">${t('skyPast')} · ${earlier}</p>` : ''}
    <button class="btn btn-gold" data-action="go" data-to="home">${t('home')}</button>
  </main>`;
}

function recap(outcomes, players = []) {
  const lang = S.settings.uiLang;
  const counted = outcomes.filter(o => o.state !== 'revealed');
  const correct = o => o.state === 'correct' || o.state === 'rescued';
  const cards = outcomes.filter(currentQuestion).sort((a,b) => Number(correct(a)) - Number(correct(b)));
  const different = Array.from(new Set(cards.map(o => o.cat)), cat => cards.find(o => o.cat === cat));
  const selected = [...new Map([...different, ...cards].map(o => [o.id,o])).values()].slice(0, 3);
  return `<section class="card recap">
    <h2>${icon('book')} ${t('learningEnd')}</h2>
    ${counted.length ? `<p>${t('familyResults', {right: counted.filter(correct).length, count: counted.length})}</p>` : ''}
    ${selected.map(o => {
      const q = byId[o.id];
      return `<details><summary>${esc(questionText(q,lang))}</summary>
        <b>${esc(answerText(q,lang))}</b><p>${esc(q.explain[lang])}</p>
        <p class="source">${esc(q.source[lang])}</p>${flagBtn(q.id)}</details>`;
    }).join('')}
    ${players.map(p => `<div class="line"><button class="quiet" data-action="profile" data-name="${esc(p.name)}"><bdi>${esc(p.name)}</bdi></button>
      ${S.game.stats[p.id].steals ? t('familyRescue') : S.game.correct[p.id] ? t('familyCorrect',{n:S.game.correct[p.id]}) : t('familyJoined')}</div>`).join('')}
    <button class="quiet" data-action="go" data-to="constellation">${icon('sky')} ${t('ourSky')}</button>
  </section>`;
}

// The family discusses each question aloud and reveals the answer together, like Car mode.
function startLearning(name) {
  const practice = !!name;
  const picker = makePicker();
  const choice = S.study || {};
  const ids = practice ? revisit(name) : [];
  if (!practice) {
    const levels = [...new Set(S.players.map(p => p.level))];
    for (let i = 0; i < 5; i++) {
      const order = Number(choice.level) ? [Number(choice.level)] : [...levels.slice(i % levels.length), ...levels.slice(0,i % levels.length)];
      let id;
      for (const level of order) {
        id = picker.pick(['mcq','tf','order','who'], level, { cat: choice.cat || null });
        if (id) break;
      }
      if (!id) break;
      ids.push(id);
    }
  }
  if (!ids.length) return FX.toast(t('noPool'));
  if (!practice && readSnapshot() && !confirm(t('discardConfirm'))) return;
  const game = freshGame(practice ? 'practice' : 'learn', [], picker);
  game.reader = name;
  game.study = { ...choice };
  game.lang = S.players.find(p => p.name === name)?.lang || S.settings.uiLang;
  game.car = { asked: [], queue: ids, outcomes: [] };
  S.game = game;
  advanceReading();
}

async function advanceReading() {
  const g = S.game;
  const c = g.car;
  if (g.saved) return;
  const id = c.queue.shift();
  if (!id) {
    g.saved = true;
    if (g.mode === 'learn') {
      Storage.saveGame(null);
      const record = { id: g.id, outcomeVersion: 1, mode: 'learn', players: [], winners: [], qids: c.asked, outcomes: c.outcomes };
      const epoch = Storage.session;
      const history = await Storage.addGame(record);
      if (epoch === Storage.session) S.history = history;
      if (g !== S.game || S.screen !== 'car') return;
    }
    return go('studyDone');
  }
  c.asked.push(id);
  const q = byId[id];
  c.cur = { qid: id, cluesShown: 1, order: q.type === 'tf' ? [] : shuffle([0,1,2,3]) };
  go('car');
}

function finishReading(mastered) {
  const g = S.game;
  if (!g.car.cur.revealed || g.saved) return;
  const id = g.car.cur.qid;
  g.car.outcomes.push(outcome(id, 'revealed'));
  if (g.mode === 'practice' && mastered) {
    const player = S.players.find(p => p.name === g.reader);
    if (player) {
      player.practised ||= {};
      player.practised[id] = S.history.at(-1)?.id;
      saveProfiles();
    }
  }
  advanceReading();
}

VIEWS.study = () => {
  const study = S.study || {};
  return `${topBar()}<main class="screen narrow">
    <h1>${t('mode_learn')}</h1>
    <div class="card center">
      <p>${t('hint_learn')}</p>
      <label class="field">${t('sessionTopic')}
        <select class="select" data-input="studyCat">
          <option value="">${t('allCategories')}</option>
          ${Badges.CATS.map(cat => `<option value="${cat}" ${study.cat === cat ? 'selected' : ''}>${t('cat_'+cat)}</option>`).join('')}
        </select>
      </label>
      <div class="field-row centered">${seg('studyLevel', study.level || 'auto', [['auto',t('carAuto')],['1',stars(1)],['2',stars(2)],['3',stars(3)]])}</div>
      <button class="btn btn-big btn-gold" data-action="startLearning">${t('learnMore')}</button>
    </div>
  </main>`;
};

VIEWS.studyDone = () => `${topBar()}<main class="screen narrow center">
  <h1>${t(S.game.reader ? 'practiceDone' : 'learned')}</h1>
  ${recap(S.game.car.outcomes)}
  ${!S.game.reader ? `<button class="btn btn-ghost light" data-action="startLearning">${t('playAgain')}</button>` : ''}
  <button class="btn btn-big btn-gold" data-action="go" data-to="home">${t('home')}</button>
</main>`;
