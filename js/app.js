// App entry: screens (home, map, lesson, garage, parent) and navigation.

import { getState, update } from './storage.js';
import { t, cleanName, variantCount } from './i18n.js';
import { mountBib, say, sayText, repeat, mood, silence } from './bib.js';
import { play, unlockAudio } from './sfx.js';
import { PLANETS, LESSONS, isUnlocked } from './lessons.js';
import { pieceSVG } from './pieces.js';
import { h, iconButton, topBar, starsHTML, mathGate } from './ui.js';
import { renderLesson } from './lesson.js';
import { renderGarage } from './garage.js';
import { renderParent } from './parent.js';
import { renderPlay } from './play.js';
import { renderSanta } from './santa.js';

const app = document.getElementById('app');
let cleanup = null;

const SCREENS = {
  welcome: renderWelcome, home: renderHome, map: renderMap, lesson: renderLesson,
  garage: renderGarage, parent: renderParent, play: renderPlay, santa: renderSanta,
};

function go(name, params = {}) {
  silence();
  if (typeof cleanup === 'function') cleanup();
  cleanup = SCREENS[name](app, params, go) || null;
  app.scrollTop = 0;
  window.scrollTo(0, 0);
}

// Gear button that opens the parent area only after a long press (so the child doesn't wander in).
function parentGear() {
  const b = h(`<button class="icon-btn gear" aria-label="${t('p_title')}" title="${t('p_hold')}">
    <svg viewBox="0 0 36 36" class="ring"><circle cx="18" cy="18" r="16"/></svg><span>⚙️</span></button>`);
  let timer = null;
  const start = (e) => {
    e.preventDefault();
    b.classList.add('holding');
    timer = setTimeout(async () => {
      b.classList.remove('holding');
      if (await mathGate()) go('parent'); // grown-ups only: two math questions
    }, 1500);
  };
  const cancel = () => { clearTimeout(timer); b.classList.remove('holding'); };
  b.addEventListener('pointerdown', start);
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => b.addEventListener(ev, cancel));
  b.addEventListener('contextmenu', (e) => e.preventDefault());
  return b;
}

// First launch: Bib introduces himself and asks the child's name (a parent types it).
function renderWelcome(root) {
  root.innerHTML = '';
  const screen = h('<section class="screen home welcome"></section>');
  const bar = topBar({ onLangChange: () => renderWelcome(root) });
  const bibArea = h('<div class="bib-area big"></div>');
  const form = h(`<form class="name-form" autocomplete="off">
      <input class="name-input" name="name" type="text" maxlength="20" autocapitalize="words" spellcheck="false" enterkeyhint="done">
      <button class="round-btn primary big" type="submit" aria-label="ok">▶</button>
    </form>`);
  const input = form.querySelector('input');
  input.placeholder = t('name_placeholder');
  input.value = getState().settings.playerName || '';
  const skip = iconButton('⏭', 'skip', () => finish(getState().settings.playerName || ''), 'icon-btn skip-btn');
  // Step 2: boy or girl (pictures only), so Bib says "bravissimo" or "bravissima".
  const genderPick = h(`<div class="gender-pick">
      <button class="gender-btn" aria-label="boy" data-g="m">👦</button>
      <button class="gender-btn" aria-label="girl" data-g="f">👧</button>
    </div>`);
  genderPick.querySelectorAll('.gender-btn').forEach((b) => b.addEventListener('click', () => {
    play('tap');
    update((s) => { s.settings.gender = b.dataset.g; });
    finish(getState().settings.playerName);
  }));
  screen.append(bar, bibArea, form, skip);
  root.appendChild(screen);
  mountBib(bibArea, { size: 'big' });

  // Speech needs a first tap on most phones: Bib asks as soon as the screen is touched.
  let asked = false;
  const ask = () => { if (asked) return; asked = true; unlockAudio(); mood('happy'); say('name_ask'); };
  if (navigator.userActivation?.hasBeenActive) ask();
  else {
    // Show the question in the bubble right away, speak it on the first tap.
    say('name_ask');
    asked = false;
    screen.addEventListener('pointerdown', ask, { once: true });
  }

  let done = false;
  async function finish(raw) {
    if (done) return;
    const name = cleanName(raw);
    done = true;
    unlockAudio();
    update((s) => { s.settings.playerName = name; s.settings.nameAsked = true; });
    // First time ever: Santa's Christmas message (he greets the child by name himself).
    if (!getState().settings.santaSeen) { go('santa'); return; }
    if (name) {
      input.blur();
      play('bigwin');
      mood('dance', 3000);
      await Promise.race([say('name_nice'), new Promise((r) => setTimeout(r, 6000))]);
    }
    go('home', { quiet: !!name });
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = cleanName(input.value);
    if (!name) { play('oops'); input.focus(); return; }
    update((s) => { s.settings.playerName = name; });
    input.blur();
    play('beep');
    form.replaceWith(genderPick);
    mood('happy');
    say('gender_ask');
  });
}

// ---------- Easter egg: tap Bib 4+ times quickly on the home screen ----------
const EASTER_TAPS = 4;
const EASTER_WINDOW_MS = 1500;
let tapTimes = [];
let easterBag = []; // shuffled line numbers still to use, so lines don't repeat

function bibTapped() {
  const now = Date.now();
  tapTimes = tapTimes.filter((tm) => now - tm < EASTER_WINDOW_MS);
  tapTimes.push(now);
  if (tapTimes.length >= EASTER_TAPS) {
    tapTimes = [];
    if (!easterBag.length) {
      easterBag = [...Array(variantCount('easter')).keys()];
      for (let i = easterBag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [easterBag[i], easterBag[j]] = [easterBag[j], easterBag[i]];
      }
    }
    unlockAudio();
    play('boing');
    mood('dizzy', 2600);
    sayText(t('easter', null, easterBag.pop()));
  } else if (tapTimes.length === 1) {
    repeat(); // a single tap still repeats what Bib said
  }
}

function renderHome(root, { quiet = false } = {}) {
  root.innerHTML = '';
  const screen = h('<section class="screen home"></section>');
  const bar = topBar({
    left: parentGear(),
    onLangChange: () => renderHome(root),
  });
  const title = h('<div class="logo">Bib <span>♞</span></div>');
  const bibArea = h('<div class="bib-area big"></div>');
  const playBtn = iconButton('▶', 'play', () => { unlockAudio(); go('map'); }, 'round-btn primary huge pulse');
  const garageBtn = iconButton('🔧', 'garage', () => { unlockAudio(); go('garage'); }, 'round-btn secondary');
  const gameBtn = iconButton('🎮', 'games', () => { unlockAudio(); go('play'); }, 'round-btn secondary');
  const actions = h('<div class="home-actions"></div>');
  actions.append(garageBtn, playBtn, gameBtn);
  screen.append(bar, title, bibArea, actions);
  root.appendChild(screen);
  mountBib(bibArea, { size: 'big', onTap: bibTapped });
  // Speech can only start after a tap on most phones: say hello when Bib is tapped or on first tap.
  const greet = () => { unlockAudio(); mood('happy'); say('hello'); };
  if (quiet) return; // just greeted on the welcome screen
  if (navigator.userActivation?.hasBeenActive) greet();
  else screen.addEventListener('pointerdown', greet, { once: true });
}

function renderMap(root) {
  root.innerHTML = '';
  const progress = getState().progress;
  const style = getState().settings.pieceStyle;
  const screen = h('<section class="screen map"></section>');
  const bar = topBar({
    left: iconButton('🏠', 'home', () => go('home')),
    onLangChange: () => renderMap(root),
    extra: [iconButton('🔧', 'garage', () => go('garage'))],
  });
  const bibArea = h('<div class="bib-area"></div>');
  const path = h('<div class="planets"></div>');

  // Find the planet to play next, so Bib's rocket can sit next to it.
  let current = PLANETS.findIndex((p, i) => p.ready && isUnlocked(i, progress) && !progress.lessons[p.id]?.done);
  if (current < 0) current = 0;

  PLANETS.forEach((p, i) => {
    const unlocked = isUnlocked(i, progress);
    const done = progress.lessons[p.id]?.done;
    const stars = progress.lessons[p.id]?.stars || 0;
    const state = !p.ready ? 'soon' : unlocked ? 'open' : 'locked';
    const icon = p.piece ? pieceSVG(`w${p.piece}`, style) : `<span class="gift">${p.icon || '🎁'}</span>`;
    const b = h(`
      <button class="planet ${state} ${i % 2 ? 'right' : 'left'} ${i === current ? 'current' : ''}"
        style="--p1:${p.color[0]};--p2:${p.color[1]}" aria-label="${p.id}">
        <span class="orb">${icon}<span class="ring-deco"></span></span>
        <span class="badge">${state === 'locked' ? '🔒' : state === 'soon' ? '🚧' : done ? starsHTML(stars) : ''}</span>
        ${i === current ? '<span class="rocket">🚀</span>' : ''}
      </button>`);
    b.addEventListener('click', () => {
      if (state === 'open' && LESSONS[p.id]) { play('beep'); go('lesson', { planetId: p.id }); return; }
      play('locked');
      b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
      mood('oops');
      say(state === 'soon' ? 'soon' : 'locked');
    });
    path.appendChild(b);
  });

  screen.append(bar, bibArea, path);
  root.appendChild(screen);
  mountBib(bibArea, { size: 'small' });
  say('map');
  requestAnimationFrame(() => path.querySelector('.current')?.scrollIntoView({ block: 'center', behavior: 'smooth' }));
}

// ---------- start ----------
document.documentElement.lang = getState().settings.lang;
{
  const st = getState().settings;
  // First launch: ask the name. Santa flagged as "not heard yet" (also from the parent area): play him.
  go(!st.nameAsked ? 'welcome' : !st.santaSeen ? 'santa' : 'home');
}

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
