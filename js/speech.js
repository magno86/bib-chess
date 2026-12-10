// Bib's voice: the browser's built-in text-to-speech.
// speak() returns a promise that resolves when Bib has finished talking.

import { getState } from './storage.js';
import { speechLang } from './i18n.js';

const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
let voices = [];
let current = null; // { resolve, timer }
const listeners = new Set(); // called with true/false when talking starts/stops

function loadVoices() {
  if (!synth) return;
  voices = synth.getVoices() || [];
}
if (synth) {
  loadVoices();
  synth.addEventListener?.('voiceschanged', loadVoices);
}

export function onTalking(fn) { listeners.add(fn); return () => listeners.delete(fn); }
function emit(v) { listeners.forEach((fn) => fn(v)); }

export function hasVoiceFor(langTag) {
  loadVoices();
  const base = langTag.slice(0, 2).toLowerCase();
  return voices.some((v) => v.lang && v.lang.toLowerCase().startsWith(base));
}

function pickVoice(langTag) {
  loadVoices();
  const base = langTag.slice(0, 2).toLowerCase();
  const matches = voices.filter((v) => v.lang && v.lang.toLowerCase().replace('_', '-').startsWith(base));
  if (!matches.length) return null;
  // Prefer the exact region, then local (offline) voices.
  const exact = matches.filter((v) => v.lang.toLowerCase().replace('_', '-') === langTag.toLowerCase());
  const pool = exact.length ? exact : matches;
  return pool.find((v) => v.localService) || pool[0];
}

export function stop() {
  if (synth) synth.cancel();
  finish();
}

function finish() {
  if (!current) return;
  clearTimeout(current.timer);
  const { resolve } = current;
  current = null;
  emit(false);
  resolve();
}

// opts: { pitch, rate } to override the voice settings (e.g. Santa's deep voice).
export function speak(text, opts = {}) {
  stop();
  return new Promise((resolve) => {
    // Safety net: some browsers never fire "end". Estimate the duration.
    const { rate } = getState().settings;
    const estimate = 1500 + (text.length * 75) / Math.max(rate, 0.5);
    current = { resolve, timer: setTimeout(finish, estimate + 4000) };
    emit(true);

    if (!synth) { current.timer = setTimeout(finish, estimate); return; }

    const u = new SpeechSynthesisUtterance(text);
    const tag = speechLang();
    u.lang = tag;
    const v = pickVoice(tag);
    if (v) u.voice = v;
    const s = getState().settings;
    u.rate = opts.rate ?? s.rate;
    u.pitch = opts.pitch ?? s.pitch;
    const mine = current;
    u.onend = () => { if (current === mine) finish(); };
    u.onerror = () => { if (current === mine) finish(); };
    synth.speak(u);
  });
}
