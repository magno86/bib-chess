// Santa's Christmas message: shown once after the child's name is entered
// (and again from the parent area). Snowy night, sleigh bells, Santa talks, then Bib says thanks.

import { t } from './i18n.js';
import { speak, stop } from './speech.js';
import { mountBib, say, mood } from './bib.js';
import { play, unlockAudio } from './sfx.js';
import { getState, update } from './storage.js';
import { h, iconButton, wait } from './ui.js';

const LINES = ['santa_1', 'santa_2', 'santa_3', 'santa_4', 'santa_5', 'santa_6'];
const SANTA_VOICE = { pitch: 0.55, rate: 0.9 }; // deeper and slower than Bib

function santaSVG() {
  return `
<svg class="santa-svg" viewBox="0 0 220 260" xmlns="http://www.w3.org/2000/svg" aria-label="Babbo Natale">
  <!-- body -->
  <path d="M38 258 Q36 166 110 152 Q184 166 182 258 Z" fill="#d62828" stroke="#7a1010" stroke-width="4"/>
  <rect x="99" y="152" width="22" height="58" fill="#fff"/>
  <rect x="38" y="208" width="144" height="18" fill="#2b2b2b"/>
  <rect x="95" y="203" width="30" height="28" rx="5" fill="none" stroke="#ffd23f" stroke-width="6"/>
  <!-- mittens (waving) -->
  <g class="santa-arm-l"><path d="M46 190 Q20 170 22 140" stroke="#d62828" stroke-width="22" stroke-linecap="round" fill="none"/>
    <circle cx="22" cy="132" r="15" fill="#2b9348" stroke="#1b5e20" stroke-width="3"/></g>
  <g class="santa-arm-r"><path d="M174 190 Q194 205 200 222" stroke="#d62828" stroke-width="22" stroke-linecap="round" fill="none"/>
    <circle cx="202" cy="228" r="15" fill="#2b9348" stroke="#1b5e20" stroke-width="3"/></g>
  <!-- beard -->
  <path d="M50 100 Q44 182 110 196 Q176 182 170 100 Q150 128 110 126 Q70 128 50 100 Z" fill="#fff" stroke="#dcdcdc" stroke-width="3"/>
  <!-- face -->
  <ellipse cx="110" cy="98" rx="44" ry="40" fill="#ffd9b8"/>
  <circle cx="84" cy="108" r="8" fill="#ff8fa3" opacity=".6"/><circle cx="136" cy="108" r="8" fill="#ff8fa3" opacity=".6"/>
  <path class="santa-eye" d="M86 92 q9 -9 18 0" stroke="#3a2a1a" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  <path class="santa-eye" d="M116 92 q9 -9 18 0" stroke="#3a2a1a" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  <path d="M84 80 q10 -7 20 -2 M116 78 q10 -5 20 2" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
  <circle cx="110" cy="106" r="8" fill="#f4978e"/>
  <ellipse class="santa-mouth" cx="110" cy="128" rx="9" ry="4" fill="#8b1e1e"/>
  <path d="M110 116 q-20 -8 -34 6 q16 6 34 -1 q18 7 34 1 q-14 -14 -34 -6 z" fill="#fff" stroke="#dcdcdc" stroke-width="2"/>
  <!-- hat -->
  <path d="M60 70 Q86 8 148 16 Q192 24 200 84 L176 74 Q170 46 144 44 Q168 64 160 70 Z" fill="#d62828" stroke="#7a1010" stroke-width="4"/>
  <circle class="santa-pompom" cx="200" cy="88" r="13" fill="#fff" stroke="#dcdcdc" stroke-width="2"/>
  <rect x="54" y="58" width="112" height="22" rx="11" fill="#fff" stroke="#dcdcdc" stroke-width="2"/>
</svg>`;
}

export function renderSanta(root, _params, go) {
  root.innerHTML = '';
  const screen = h('<section class="screen santa-screen"></section>');
  const snow = h('<div class="snow" aria-hidden="true"></div>');
  for (let i = 0; i < 40; i++) {
    const f = document.createElement('i');
    f.textContent = '❄';
    f.style.left = `${Math.random() * 100}%`;
    f.style.fontSize = `${10 + Math.random() * 16}px`;
    f.style.animationDuration = `${5 + Math.random() * 6}s`;
    f.style.animationDelay = `${-Math.random() * 10}s`;
    snow.appendChild(f);
  }
  const bubble = h('<div class="bubble santa-bubble"></div>');
  const santa = h(`<div class="santa">${santaSVG()}</div>`);
  const bibArea = h('<div class="bib-area santa-bib"></div>');
  const nextBtn = iconButton('▶', 'next', () => advance(), 'round-btn primary big');
  const controls = h('<div class="controls"></div>');
  controls.appendChild(nextBtn);
  screen.append(snow, bubble, santa, bibArea, controls);
  root.appendChild(screen);

  let alive = true;
  let index = -1;
  let token = 0;

  async function showLine(i) {
    const my = ++token;
    const text = t(LINES[i]);
    bubble.textContent = text;
    bubble.classList.remove('pop'); void bubble.offsetWidth; bubble.classList.add('pop');
    santa.classList.add('talking');
    if (i === 0) play('hohoho');
    // Wait for the speech, but keep each bubble up long enough to read even if the device has no voice.
    await Promise.all([speak(text, SANTA_VOICE), wait(1500 + text.length * 45)]);
    santa.classList.remove('talking');
    if (!alive || my !== token) return;
    await wait(700);
    if (!alive || my !== token) return;
    advance();
  }

  async function bibThanks() {
    const my = ++token;
    update((s) => { s.settings.santaSeen = true; });
    bubble.classList.add('hidden');
    santa.classList.add('wave');
    mountBib(bibArea, { size: 'small' });
    bibArea.classList.add('in');
    play('beep');
    mood('dance', 3000);
    await Promise.all([say('santa_bib'), wait(3500)]);
    if (!alive || my !== token) return;
    nextBtn.classList.add('pulse');
    await wait(1500);
    if (!alive || my !== token) return;
    finish();
  }

  function finish() {
    alive = false;
    stop();
    go('home', { quiet: true });
  }

  // ▶ skips to the next bubble (or leaves at the end).
  function advance() {
    if (!alive) return;
    stop();
    santa.classList.remove('talking');
    index++;
    if (index < LINES.length) showLine(index);
    else if (index === LINES.length) bibThanks();
    else finish();
  }

  function start() {
    unlockAudio();
    santa.hidden = false;
    controls.hidden = false;
    play('jingle');
    setTimeout(() => { if (alive) advance(); }, 900); // let Santa slide in first
  }

  if (navigator.userActivation?.hasBeenActive) {
    start();
  } else {
    // Opened straight from the home screen icon: phones only allow sound after a tap,
    // so first show a wrapped present to tap.
    santa.hidden = true;
    controls.hidden = true;
    bubble.textContent = t('santa_gift');
    const gift = h('<button class="gift-box" aria-label="open">🎁</button>');
    gift.addEventListener('click', () => { gift.remove(); start(); }, { once: true });
    screen.insertBefore(gift, bibArea);
  }

  return () => { alive = false; token++; stop(); };
}

export function santaSeen() { return !!getState().settings.santaSeen; }
