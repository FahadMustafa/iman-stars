/* global S, Sound, VIEWS, Cast */
// Visual and touch effects: confetti, score count-ups, toasts, vibration and the bottom sheet.
const FX = (() => {
  const canvas = document.getElementById('confetti');
  const ctx = canvas.getContext('2d');
  const sheet = document.getElementById('sheet');
  const toastEl = document.getElementById('toast');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let opener;
  function clearParticles() {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    parts = [];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  motion.addEventListener?.('change', clearParticles);
  const colors = ['#f2c14e', '#1f9e89', '#e76f51', '#7b5ea7', '#3a86c8', '#fffaf0'];
  let parts = [];
  let raf = null;

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    parts.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.g;
      p.vx *= p.drag;
      p.rot += p.vr;
      p.life--;
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life / 30);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.star) {
        ctx.font = `${p.size * 2}px serif`;
        ctx.fillText('★', 0, 0);
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      }
      ctx.restore();
    });
    parts = parts.filter((p) => p.y < canvas.height + 40 && p.life > 0);
    raf = parts.length ? requestAnimationFrame(frame) : null;
  }

  function fit() {
    if (canvas.width !== innerWidth || canvas.height !== innerHeight) {
      canvas.width = innerWidth;
      canvas.height = innerHeight;
    }
  }

  function start() {
    if (!raf) frame();
  }

  // Count each score chip up (or down) from what was last shown to its new value.
  function countScores() {
    const g = S.game;
    if (!g) return;
    document.querySelectorAll('[data-score]').forEach((el) => {
      const pid = el.dataset.score;
      const to = g.scores[pid];
      const from = g.shown[pid] ?? to;
      if (from === to) {
        el.textContent = to;
        return;
      }
      const chip = el.closest('.score-chip');
      chip?.classList.add(to > from ? 'gain' : 'loss');
      if (chip) {
        const delta = document.createElement('span');
        delta.className = `delta ${to > from ? 'up' : 'down'}`;
        delta.textContent = `${to > from ? '+' : '−'}${Math.abs(to - from)}`;
        chip.appendChild(delta);
      }
      const t0 = performance.now();
      const dur = motion.matches ? 1 : 700;
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        el.textContent = Math.round(from + (to - from) * (1 - (1 - k) ** 3));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      g.shown[pid] = to;
    });
  }

  let toastTimer = null;

  return {
    clearParticles,
    get reduced() { return motion.matches; },
    // Big celebration from the top of the screen.
    burst() {
      if (typeof Cast !== 'undefined') Cast.cue({ kind: 'fx', fn: 'burst' });
      if (motion.matches) return;
      fit();
      for (let i = 0; i < 180; i++) {
        parts.push({
          x: Math.random() * canvas.width,
          y: -20 - Math.random() * canvas.height * 0.5,
          vx: (Math.random() - 0.5) * 2,
          vy: 2 + Math.random() * 3,
          g: 0.05,
          drag: 1,
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.2,
          size: 6 + Math.random() * 8,
          color: colors[i % colors.length],
          star: Math.random() < 0.25,
          life: 600,
        });
      }
      start();
    },

    // A small pop of confetti from an element (a right answer, a prize).
    burstFrom(el, count = 46) {
      if (typeof Cast !== 'undefined') Cast.cue({ kind: 'fx', fn: 'burstCenter', count });
      if (motion.matches || !el) return;
      fit();
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const v = 3 + Math.random() * 6;
        parts.push({
          x: cx,
          y: cy,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 3,
          g: 0.22,
          drag: 0.97,
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.3,
          size: 5 + Math.random() * 6,
          color: colors[i % colors.length],
          star: Math.random() < 0.35,
          life: 70 + Math.random() * 40,
        });
      }
      start();
    },

    vibrate(pattern) {
      if (S.settings.vibrate && navigator.vibrate) {
        try {
          navigator.vibrate(pattern);
        } catch {
          /* not allowed — ignore */
        }
      }
    },

    afterRender() {
      countScores();
    },

    toast(text, undo) {
      clearTimeout(toastTimer);
      toastEl.innerHTML = `<span>${esc(text)}</span>${undo ? `<button class="toast-btn" data-action="toastUndo">${esc(undo.label)}</button>` : ''}`;
      toastEl.undo = undo?.fn || null;
      toastEl.classList.add('show');
      toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3500);
    },

    hideToast() {
      clearTimeout(toastTimer);
      toastEl.classList.remove('show');
    },

    openSheet() {
      opener = document.activeElement;
      app.inert = toastEl.inert = true;
      sheet.inert = false;
      sheet.hidden = false;
      this.refreshSheet();
      requestAnimationFrame(() => { if (S.flagging || S.castSheetOpen) sheet.classList.add('open'); });
    },

    refreshSheet() {
      if (sheet.hidden) return;
      const controls = 'button, input';
      const index = [...sheet.querySelectorAll(controls)].indexOf(document.activeElement);
      sheet.innerHTML = S.castSheetOpen ? VIEWS.castSheet() : VIEWS.flagSheet();
      (sheet.querySelectorAll(controls)[index] || sheet.querySelector(controls))?.focus({ preventScroll: true });
    },

    closeSheet() {
      sheet.classList.remove('open');
      sheet.inert = true;
      app.inert = toastEl.inert = false;
      opener?.focus({ preventScroll: true });
      opener = null;
      setTimeout(() => {
        if (!sheet.classList.contains('open')) {
          sheet.hidden = true;
          sheet.innerHTML = '';
        }
      }, 250);
    },
  };
})();
