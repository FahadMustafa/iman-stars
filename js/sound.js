/* global Cast */
// Chimes only — simple tones generated with the Web Audio API. No music, no audio files.
const Sound = (() => {
  let ctx = null;
  let enabled = true;

  function audio() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  // One soft bell-like tone: a sine wave with a quick attack and long fade.
  function tone(freq, start, duration = 0.9, volume = 0.18) {
    const ac = audio();
    if (!ac) return;
    const t = ac.currentTime + start;
    const osc = ac.createOscillator();
    const overtone = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    overtone.type = 'sine';
    osc.frequency.value = freq;
    overtone.frequency.value = freq * 2.01;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(volume, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    const overtoneGain = ac.createGain();
    overtoneGain.gain.value = 0.25;
    osc.connect(gain);
    overtone.connect(overtoneGain).connect(gain);
    gain.connect(ac.destination);
    osc.start(t);
    overtone.start(t);
    osc.stop(t + duration + 0.05);
    overtone.stop(t + duration + 0.05);
  }

  function play(fn) {
    if (enabled) fn();
  }

  // A major pentatonic scale, so rising streak chimes always sound pleasant.
  const SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760, 2093];

  const api = {
    setEnabled(value) {
      enabled = value;
    },
    unlock: () => audio(),
    context: () => audio(),
    tap: () => play(() => tone(880, 0, 0.25, 0.08)),
    correct: () => play(() => { tone(784, 0); tone(1047, 0.12, 1.1); }),
    wrong: () => play(() => tone(330, 0, 0.6, 0.12)),
    clue: () => play(() => tone(660, 0, 0.5, 0.1)),
    turn: () => play(() => { tone(523, 0, 0.5, 0.1); tone(659, 0.1, 0.6, 0.1); }),
    tick: () => play(() => tone(1200, 0, 0.12, 0.05)),
    win: () => play(() => {
      [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.13, 1.4, 0.14));
    }),
    // Each answer in a streak rings one step higher.
    streak: (n) => play(() => tone(SCALE[Math.min(n, SCALE.length - 1)], 0, 0.5, 0.12)),
    golden: () => play(() => {
      [1047, 1319, 1568, 2093, 1568, 2093].forEach((f, i) => tone(f, i * 0.07, 0.9, 0.08));
    }),
    buzz: () => play(() => { tone(988, 0, 0.3, 0.16); tone(1319, 0.08, 0.5, 0.16); }),
    reward: () => play(() => { tone(784, 0, 0.6); tone(988, 0.1, 0.6); tone(1175, 0.2, 1.0); }),
    // Rising chimes that build suspense before the champion is revealed.
    drumroll: (seconds = 2) => play(() => {
      const steps = Math.round(seconds * 6);
      for (let i = 0; i < steps; i++) tone(440 + i * 25, (i / steps) * seconds, 0.2, 0.04 + (i / steps) * 0.06);
    }),
    badge: () => play(() => { tone(1319, 0, 0.5, 0.1); tone(1760, 0.09, 0.9, 0.1); }),
  };

  // Casting with sound on the TV: game cues ring there instead of here (no echo). Taps stay on the phone.
  const TV_CUES = ['correct', 'wrong', 'clue', 'turn', 'tick', 'win', 'streak', 'golden', 'buzz', 'reward', 'drumroll', 'badge'];
  for (const fn of TV_CUES) {
    const local = api[fn];
    api[fn] = (arg) => {
      if (typeof Cast === 'undefined' || !Cast.soundOnTv()) return local(arg);
      if (enabled) Cast.cue({ kind: 'sound', fn, arg });
    };
  }
  return api;
})();
