/* global Sound */
// Plays pre-recorded Arabic narration clips (48 kbps mono MP3) via Web Audio API.
// Shares Sound's unlocked AudioContext so multi-clip sequences work seamlessly on mobile Safari.
const Narrator = (() => {
  const MAX_BUFFERS = 80;
  const FETCH_TIMEOUT_MS = 6000;
  const PAUSE_AFTER_PROMPT = 520;
  const PAUSE_BETWEEN_CLUES = 440;
  const PAUSE_BETWEEN_OPTIONS = 300;
  const PAUSE_TF_OPTIONS = 250;

  let index = null; // null = not loaded, false = unavailable (404), object = { [qid]: {...} }
  let indexPromise = null;
  let session = 0;
  let playing = false;
  let activeSource = null;
  let pauseTimer = null;
  let pendingDone = null;
  const buffers = new Map(); // id -> { buffer, offset, duration }
  const inflight = new Map(); // id -> Promise

  function clipSequence(idx, q, turn, opts = {}) {
    if (!idx || !q) return null;
    const entry = idx[q.id];
    if (!entry) return null;
    const eliminated = turn?.eliminated || [];
    const steps = [];

    if (q.type === 'tf') {
      if (!entry.q || !entry.options?.[0] || !entry.options?.[1]) return null;
      steps.push(
        { id: entry.q, pause: PAUSE_AFTER_PROMPT },
        { id: entry.options[0], pause: PAUSE_TF_OPTIONS },
        { id: entry.options[1], pause: 0 },
      );
    } else if (q.type === 'order') {
      if (!entry.q || !Array.isArray(entry.items)) return null;
      const order = Array.isArray(turn?.order) ? turn.order : entry.items.map((_, i) => i);
      steps.push({ id: entry.q, pause: PAUSE_AFTER_PROMPT });
      for (let pos = 0; pos < order.length; pos++) {
        const id = entry.items[order[pos]];
        if (!id) return null;
        steps.push({ id, pause: pos < order.length - 1 ? PAUSE_BETWEEN_OPTIONS : 0 });
      }
    } else if (q.type === 'who') {
      if (!Array.isArray(entry.clues) || !Array.isArray(entry.options)) return null;
      if (opts.onlyClue != null) {
        const id = entry.clues[opts.onlyClue];
        if (!id) return null;
        steps.push({ id, pause: 0 });
      } else {
        const shown = Math.max(1, Math.min(turn?.cluesShown || 1, entry.clues.length));
        for (let i = 0; i < shown; i++) {
          const id = entry.clues[i];
          if (!id) return null;
          steps.push({ id, pause: i < shown - 1 ? PAUSE_BETWEEN_CLUES : PAUSE_AFTER_PROMPT });
        }
        const order = (Array.isArray(turn?.order) ? turn.order : entry.options.map((_, i) => i))
          .filter((i) => !eliminated.includes(i));
        for (let pos = 0; pos < order.length; pos++) {
          const id = entry.options[order[pos]];
          if (!id) return null;
          steps.push({ id, pause: pos < order.length - 1 ? PAUSE_BETWEEN_OPTIONS : 0 });
        }
      }
    } else {
      if (!entry.q || !Array.isArray(entry.options)) return null;
      const order = (Array.isArray(turn?.order) ? turn.order : entry.options.map((_, i) => i))
        .filter((i) => !eliminated.includes(i));
      steps.push({ id: entry.q, pause: order.length ? PAUSE_AFTER_PROMPT : 0 });
      for (let pos = 0; pos < order.length; pos++) {
        const id = entry.options[order[pos]];
        if (!id) return null;
        steps.push({ id, pause: pos < order.length - 1 ? PAUSE_BETWEEN_OPTIONS : 0 });
      }
    }

    return steps.length ? steps : null;
  }

  function trimBounds(samples, sampleRate) {
    const total = samples.length / sampleRate;
    if (!samples.length || !sampleRate) return { offset: 0, duration: total };
    const threshold = 0.015;
    let first = -1;
    let last = -1;
    for (let i = 0; i < samples.length; i++) {
      if (Math.abs(samples[i]) > threshold) { first = i; break; }
    }
    if (first < 0) return { offset: 0, duration: total };
    for (let i = samples.length - 1; i >= first; i--) {
      if (Math.abs(samples[i]) > threshold) { last = i; break; }
    }
    const lead = Math.round(sampleRate * 0.06);
    const trail = Math.round(sampleRate * 0.09);
    const start = Math.max(0, first - lead);
    const end = Math.min(samples.length, last + trail);
    return { offset: start / sampleRate, duration: Math.max(0.12, (end - start) / sampleRate) };
  }

  function setPlaying(value) {
    playing = value;
    if (typeof document === 'undefined') return;
    for (const el of document.querySelectorAll('[data-action="readAloud"], [data-action="readCard"]')) {
      el.classList.toggle('speaking', value);
      el.setAttribute('aria-pressed', value ? 'true' : 'false');
    }
  }

  function clearActive() {
    if (pauseTimer) { clearTimeout(pauseTimer); pauseTimer = null; }
    if (activeSource) {
      try { activeSource.onended = null; activeSource.stop(); } catch {}
      activeSource = null;
    }
  }

  function finishDone() {
    const fn = pendingDone;
    pendingDone = null;
    if (fn) fn();
  }

  function stop(triggerDone = false) {
    session++;
    clearActive();
    if (playing) setPlaying(false);
    if (triggerDone) finishDone();
    else pendingDone = null;
  }

  async function fetchWithTimeout(url, ms = FETCH_TIMEOUT_MS) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), ms) : null;
    try {
      return await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function loadIndex() {
    if (index && typeof index === 'object') return index;
    if (index === false) return null;
    if (indexPromise) return indexPromise;
    indexPromise = (async () => {
      try {
        const res = await fetchWithTimeout('audio/index.json', 4000);
        if (res.status === 404 || res.status === 403) {
          index = false;
          return null;
        }
        if (!res.ok) return null;
        const data = await res.json();
        if (data && typeof data === 'object') {
          index = data;
          return index;
        }
        return null;
      } catch {
        return null;
      } finally {
        indexPromise = null;
      }
    })();
    return indexPromise;
  }

  function rememberBuffer(id, entry) {
    if (buffers.has(id)) buffers.delete(id);
    buffers.set(id, entry);
    if (buffers.size > MAX_BUFFERS) {
      const oldest = buffers.keys().next().value;
      buffers.delete(oldest);
    }
  }

  function loadClip(id, ac) {
    if (buffers.has(id)) {
      const hit = buffers.get(id);
      rememberBuffer(id, hit);
      return Promise.resolve(hit);
    }
    if (inflight.has(id)) return inflight.get(id);
    const task = (async () => {
      const res = await fetchWithTimeout(`audio/${id}.mp3`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const raw = await res.arrayBuffer();
      const buffer = await ac.decodeAudioData(raw.slice(0));
      const bounds = trimBounds(buffer.getChannelData(0), buffer.sampleRate);
      const entry = { buffer, offset: bounds.offset, duration: bounds.duration };
      rememberBuffer(id, entry);
      return entry;
    })();
    inflight.set(id, task);
    task.finally(() => inflight.delete(id));
    return task;
  }

  async function ensureRunning(ac) {
    if (!ac) return false;
    if (ac.state === 'running') return true;
    try {
      await Promise.race([
        ac.resume(),
        new Promise((resolve) => setTimeout(resolve, 350)),
      ]);
    } catch {
      return false;
    }
    return ac.state === 'running';
  }

  function playBuffer(ac, entry, mySession) {
    return new Promise((resolve) => {
      if (mySession !== session) return resolve(false);
      const src = ac.createBufferSource();
      src.buffer = entry.buffer;
      src.connect(ac.destination);
      activeSource = src;
      let done = false;
      const safety = setTimeout(() => {
        if (!done) { done = true; if (activeSource === src) activeSource = null; resolve(mySession === session); }
      }, Math.ceil((entry.duration + 1.5) * 1000));
      src.onended = () => {
        clearTimeout(safety);
        if (!done) { done = true; if (activeSource === src) activeSource = null; resolve(mySession === session); }
      };
      try {
        src.start(0, entry.offset, entry.duration);
      } catch {
        clearTimeout(safety);
        if (activeSource === src) activeSource = null;
        resolve(false);
      }
    });
  }

  function waitGap(ms, mySession) {
    if (!ms || mySession !== session) return Promise.resolve(mySession === session);
    return new Promise((resolve) => {
      pauseTimer = setTimeout(() => {
        pauseTimer = null;
        resolve(mySession === session);
      }, ms);
    });
  }

  function playQuestion(q, turn, { onDone, onFallback, onlyClue } = {}) {
    stop(true);
    const mySession = ++session;
    pendingDone = onDone || null;
    setPlaying(true);

    (async () => {
      const ac = typeof Sound !== 'undefined' && Sound.context ? Sound.context() : null;
      const [idx, running] = await Promise.all([loadIndex(), ensureRunning(ac)]);
      if (mySession !== session) return;

      const seq = clipSequence(idx, q, turn, { onlyClue });
      if (!seq || !running) {
        setPlaying(false);
        const done = pendingDone;
        pendingDone = null;
        if (onFallback) onFallback(done);
        else if (done) done();
        return;
      }

      // Start fetching & decoding every clip in the turn in parallel.
      const tasks = new Map();
      for (const step of seq) {
        if (!tasks.has(step.id)) tasks.set(step.id, loadClip(step.id, ac).catch(() => null));
      }

      let playedAny = false;
      for (let i = 0; i < seq.length; i++) {
        if (mySession !== session) return;
        const entry = await tasks.get(seq[i].id);
        if (mySession !== session) return;
        if (!entry) {
          setPlaying(false);
          const done = pendingDone;
          pendingDone = null;
          if (!playedAny && onFallback) onFallback(done);
          else if (done) done();
          return;
        }
        playedAny = true;
        const ok = await playBuffer(ac, entry, mySession);
        if (!ok || mySession !== session) return;
        if (seq[i].pause) {
          const keepGoing = await waitGap(seq[i].pause, mySession);
          if (!keepGoing) return;
        }
      }

      if (mySession === session) {
        setPlaying(false);
        finishDone();
      }
    })();
  }

  function prefetch(q, turn) {
    if (!q || index === false) return;
    loadIndex().then((idx) => {
      const seq = clipSequence(idx, q, turn);
      if (!seq) return;
      const ac = typeof Sound !== 'undefined' && Sound.context ? Sound.context() : null;
      const seen = new Set();
      for (const step of seq) {
        if (seen.has(step.id)) continue;
        seen.add(step.id);
        if (ac) loadClip(step.id, ac).catch(() => {});
        else fetchWithTimeout(`audio/${step.id}.mp3`).catch(() => {});
      }
    });
  }

  // Kick off index fetch quietly on page load so it's ready before the first question.
  if (typeof window !== 'undefined' && typeof fetch === 'function') {
    loadIndex();
  }

  return {
    available: () => index !== false,
    isPlaying: () => playing,
    clipSequence,
    trimBounds,
    playQuestion,
    prefetch,
    stop,
  };
})();

if (typeof module !== 'undefined') module.exports = { Narrator };
