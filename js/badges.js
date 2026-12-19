// Ranks and badges, worked out from saved games so they follow a player's name across devices.
const Badges = (() => {
  // Total points needed for each rank. Ids are kept for old saves; names live in i18n (Seed … Knowledge Star).
  const RANKS = [
    { id: 'seed', icon: '🌱', at: 0 },
    { id: 'sprout', icon: '🌿', at: 150 },
    { id: 'student', icon: '📘', at: 400 },
    { id: 'seeker', icon: '🧭', at: 800 },
    { id: 'star', icon: '🔍', at: 1500 },
    { id: 'shining', icon: '⭐', at: 2500 },
    { id: 'scholar', icon: '🌟', at: 4000 },
    { id: 'legend', icon: '✨', at: 6500 },
  ];

  const CATS = ['quran', 'prophets', 'seerah', 'companions', 'aqeedah', 'worship', 'fiqh', 'adab', 'places'];
  const CAT_ICONS = { quran: '📖', prophets: '🌊', seerah: '🐪', companions: '🤝', aqeedah: '☝️', worship: '🕌', fiqh: '⚖️', adab: '💐', places: '🗺️' };
  const CAT_GOAL = 20;

  // Each badge: an id (text lives in i18n as badge_<id> / badgeHint_<id>), an icon, and a test on the totals.
  const LIST = [
    { id: 'first', icon: '🎉', test: (s) => s.games >= 1 },
    { id: 'win', icon: '🏆', test: (s) => s.wins >= 1 },
    { id: 'wins5', icon: '👑', test: (s) => s.wins >= 5 },
    { id: 'regular', icon: '🗓️', test: (s) => s.games >= 10 },
    { id: 'streak5', icon: '🔥', test: (s) => s.bestStreak >= 5 },
    { id: 'streak10', icon: '☄️', test: (s) => s.bestStreak >= 10 },
    { id: 'chance', icon: '🙋', test: (s) => s.steals >= 3 },
    { id: 'golden', icon: '💛', test: (s) => s.golden >= 1 },
    { id: 'lightning', icon: '⚡', test: (s) => s.lightning >= 8 },
    { id: 'buzzer', icon: '🛎️', test: (s) => s.buzzWins >= 5 },
    { id: 'orderly', icon: '🔢', test: (s) => s.orderPerfect >= 3 },
    { id: 'brave', icon: '🧗', test: (s) => s.brave >= 3 },
    // Replaces the old All in badge: legacy allIn wins still count, so nobody loses a badge they earned.
    { id: 'summit', icon: '🏔️', test: (s) => s.topTier + s.allIn >= 1 },
    { id: 'perfect', icon: '💯', test: (s) => s.perfectGames >= 1 },
    { id: 'hundred', icon: '🧠', test: (s) => s.correct >= 100 },
    ...CATS.map((cat) => ({ id: `cat_${cat}`, cat, icon: CAT_ICONS[cat], test: (s) => (s.cats[cat]?.[0] || 0) >= CAT_GOAL })),
  ];

  function totals(name, history) {
    const s = {
      games: 0, wins: 0, points: 0, correct: 0, answered: 0, steals: 0, golden: 0, lightning: 0, buzzWins: 0,
      orderPerfect: 0, brave: 0, allIn: 0, topTier: 0, bestStreak: 0, perfectGames: 0, best: 0, cats: {},
    };
    for (const game of history) {
      if (game.mode === 'learn' || game.mode === 'practice') continue;
      const p = (game.players || []).find((x) => x.name === name);
      if (!p) continue;
      const st = p.stats || {};
      s.games++;
      if ((game.winners || []).includes(name)) s.wins++;
      s.points += Number(p.score) || 0;
      s.best = Math.max(s.best, Number(p.score) || 0);
      s.correct += Number(p.correct) || 0;
      s.answered += Number(p.answered) || 0;
      if (p.answered >= 6 && p.correct === p.answered) s.perfectGames++;
      for (const k of ['steals', 'golden', 'buzzWins', 'orderPerfect', 'brave', 'allIn', 'topTier']) s[k] += Number(st[k]) || 0;
      s.bestStreak = Math.max(s.bestStreak, Number(st.bestStreak) || 0);
      s.lightning = Math.max(s.lightning, Number(st.lightning) || 0);
      for (const [cat, ca] of Object.entries(st.cats || {})) {
        if (!CATS.includes(cat) || !Array.isArray(ca)) continue;
        const x = (s.cats[cat] ||= [0, 0]);
        x[0] += Number(ca[0]) || 0;
        x[1] += Number(ca[1]) || 0;
      }
    }
    return s;
  }

  function rankFor(points) {
    let index = 0;
    RANKS.forEach((r, i) => { if (points >= r.at) index = i; });
    const next = RANKS[index + 1] || null;
    const cur = RANKS[index];
    const progress = next ? (points - cur.at) / (next.at - cur.at) : 1;
    return { ...cur, index, next, progress };
  }

  return {
    LIST,
    RANKS,
    CATS,
    CAT_ICONS,
    CAT_GOAL,
    totals,
    rankFor,
    forPlayer(name, history) {
      const s = totals(name, history);
      return { totals: s, rank: rankFor(s.points), badges: LIST.filter((b) => b.test(s)) };
    },
  };
})();
