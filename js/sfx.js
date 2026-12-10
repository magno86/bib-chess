// Little robot sound effects made with the Web Audio API (no audio files needed).

import { getState } from './storage.js';

let ctx = null;

export function unlockAudio() {
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
  } catch { ctx = null; }
}

function tone(freq, start, dur, type = 'square', vol = 0.08, slideTo = null) {
  if (!ctx) return;
  const t0 = ctx.currentTime + start;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.02);
}

const SOUNDS = {
  tap: () => tone(660, 0, 0.06, 'square', 0.05),
  move: () => tone(300, 0, 0.18, 'triangle', 0.12, 600),
  star: () => { tone(880, 0, 0.1, 'sine', 0.12); tone(1320, 0.08, 0.18, 'sine', 0.12); },
  capture: () => { tone(500, 0, 0.2, 'sawtooth', 0.07, 120); tone(1200, 0.02, 0.08, 'square', 0.04); },
  oops: () => { tone(300, 0, 0.15, 'triangle', 0.12); tone(220, 0.14, 0.22, 'triangle', 0.12); },
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.2, 'square', 0.07)),
  bigwin: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.22, 'square', 0.07)),
  beep: () => { tone(1000, 0, 0.07, 'square', 0.05); tone(1400, 0.09, 0.07, 'square', 0.05); },
  locked: () => tone(180, 0, 0.25, 'square', 0.06),
  jingle: () => {
    // sleigh bells
    for (let i = 0; i < 10; i++) {
      tone(2400 + (i % 3) * 300, i * 0.09, 0.12, 'triangle', 0.05);
      tone(3100 + (i % 2) * 250, i * 0.09 + 0.03, 0.08, 'sine', 0.03);
    }
  },
  hohoho: () => [0, 0.32, 0.64].forEach((d) => tone(160, d, 0.24, 'triangle', 0.16, 120)),
  boing: () => { tone(180, 0, 0.25, 'sine', 0.14, 900); tone(900, 0.25, 0.35, 'sine', 0.12, 220); tone(1400, 0.05, 0.06, 'square', 0.04); },
  bark: () => { tone(620, 0, 0.09, 'square', 0.08, 330); tone(660, 0.16, 0.11, 'square', 0.08, 300); },
  check: () => { tone(880, 0, 0.12, 'square', 0.08); tone(880, 0.16, 0.12, 'square', 0.08); },
  transform: () => [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.07, 0.15, 'sine', 0.1)),
};

export function play(name) {
  if (!getState().settings.sfx) return;
  unlockAudio();
  SOUNDS[name]?.();
}
