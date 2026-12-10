// Bib, the robot teacher: drawing, speech bubble, moods.

import { speak, onTalking, stop } from './speech.js';
import { t } from './i18n.js';
import { getState } from './storage.js';

export function bibSVG() {
  return `
<svg class="bib-svg" viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" aria-label="Bib">
  <!-- antenna -->
  <line x1="100" y1="38" x2="100" y2="14" stroke="#2b3a67" stroke-width="5" stroke-linecap="round"/>
  <circle class="bib-light" cx="100" cy="12" r="9" fill="#ff5a7a" stroke="#2b3a67" stroke-width="3"/>
  <!-- ears -->
  <rect x="18" y="70" width="18" height="40" rx="8" fill="#9fc0f0" stroke="#2b3a67" stroke-width="4"/>
  <rect x="164" y="70" width="18" height="40" rx="8" fill="#9fc0f0" stroke="#2b3a67" stroke-width="4"/>
  <!-- head -->
  <rect x="32" y="36" width="136" height="110" rx="30" fill="#d6e7ff" stroke="#2b3a67" stroke-width="5"/>
  <rect x="48" y="52" width="104" height="78" rx="20" fill="#10183a"/>
  <!-- eyes (normal) -->
  <g class="bib-eyes">
    <ellipse class="bib-eye" cx="78" cy="84" rx="11" ry="14" fill="#5ff3ff"/>
    <ellipse class="bib-eye" cx="122" cy="84" rx="11" ry="14" fill="#5ff3ff"/>
    <circle cx="82" cy="79" r="4" fill="#fff"/>
    <circle cx="126" cy="79" r="4" fill="#fff"/>
  </g>
  <!-- eyes (happy ^ ^) -->
  <g class="bib-eyes-happy" fill="none" stroke="#5ff3ff" stroke-width="7" stroke-linecap="round">
    <path d="M66 90 Q78 70 90 90"/>
    <path d="M110 90 Q122 70 134 90"/>
  </g>
  <!-- cheeks -->
  <circle cx="62" cy="108" r="6" fill="#ff7aa8" opacity=".55"/>
  <circle cx="138" cy="108" r="6" fill="#ff7aa8" opacity=".55"/>
  <!-- mouth -->
  <rect class="bib-mouth" x="86" y="106" width="28" height="8" rx="4" fill="#5ff3ff"/>
  <!-- neck + body -->
  <rect x="86" y="146" width="28" height="12" fill="#9fc0f0" stroke="#2b3a67" stroke-width="4"/>
  <rect x="52" y="156" width="96" height="62" rx="18" fill="#d6e7ff" stroke="#2b3a67" stroke-width="5"/>
  <circle class="bib-heart" cx="100" cy="184" r="10" fill="#ffd23f" stroke="#2b3a67" stroke-width="3"/>
  <circle cx="72" cy="172" r="3" fill="#2b3a67"/><circle cx="128" cy="172" r="3" fill="#2b3a67"/>
  <circle cx="72" cy="204" r="3" fill="#2b3a67"/><circle cx="128" cy="204" r="3" fill="#2b3a67"/>
  <!-- arms -->
  <g class="bib-arm-l"><rect x="22" y="164" width="34" height="14" rx="7" fill="#9fc0f0" stroke="#2b3a67" stroke-width="4"/><circle cx="20" cy="171" r="10" fill="#d6e7ff" stroke="#2b3a67" stroke-width="4"/></g>
  <g class="bib-arm-r"><rect x="144" y="164" width="34" height="14" rx="7" fill="#9fc0f0" stroke="#2b3a67" stroke-width="4"/><circle cx="180" cy="171" r="10" fill="#d6e7ff" stroke="#2b3a67" stroke-width="4"/></g>
</svg>`;
}

let active = null; // { root, bubble }
let lastText = '';
let moodTimer = null;

onTalking((on) => {
  if (active) active.root.classList.toggle('talking', on);
});

// Puts Bib into `container`. Only one Bib is active at a time (the one on screen).
// onTap: what tapping Bib does (default: repeat the last sentence).
export function mountBib(container, { size = 'small', onTap = null } = {}) {
  const root = document.createElement('div');
  root.className = `bib bib-${size}`;
  root.innerHTML = `<div class="bubble" hidden></div><button class="bib-body" aria-label="Bib">${bibSVG()}</button>`;
  container.appendChild(root);
  const bubble = root.querySelector('.bubble');
  root.querySelector('.bib-body').addEventListener('click', () => (onTap ? onTap() : repeat()));
  active = { root, bubble };
  return root;
}

export function say(key, vars) {
  return sayText(t(key, vars));
}

export function sayText(text) {
  lastText = text;
  if (active) {
    const show = getState().settings.showText;
    active.bubble.textContent = text;
    active.bubble.hidden = !show;
    active.bubble.classList.remove('pop');
    void active.bubble.offsetWidth;
    active.bubble.classList.add('pop');
  }
  return speak(text);
}

export function repeat() {
  if (lastText) return sayText(lastText);
  return Promise.resolve();
}

export function mood(name, ms = 1600) {
  if (!active) return;
  const r = active.root;
  r.classList.remove('happy', 'oops', 'dance', 'dizzy', 'thinking');
  void r.offsetWidth;
  r.classList.add(name);
  clearTimeout(moodTimer);
  moodTimer = setTimeout(() => r.classList.remove(name), ms);
}

export function silence() {
  stop();
  if (active) active.bubble.hidden = true;
}
