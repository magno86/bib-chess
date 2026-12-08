// App entry: screens (home, map, lesson, garage, parent) and navigation.

import { getState } from './storage.js';
import { t } from './i18n.js';
import { mountBib, say, mood, silence } from './bib.js';
import { play, unlockAudio } from './sfx.js';
import { PLANETS, LESSONS, isUnlocked } from './lessons.js';
import { pieceSVG } from './pieces.js';
import { h, iconButton, topBar, starsHTML } from './ui.js';
import { renderLesson } from './lesson.js';
import { renderGarage } from './garage.js';
import { renderParent } from './parent.js';
import { renderPlay } from './play.js';

const app = document.getElementById('app');
let cleanup = null;

const SCREENS = { home: renderHome, map: renderMap, lesson: renderLesson, garage: renderGarage, parent: renderParent, play: renderPlay };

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
    timer = setTimeout(() => { b.classList.remove('holding'); go('parent'); }, 1500);
  };
  const cancel = () => { clearTimeout(timer); b.classList.remove('holding'); };
  b.addEventListener('pointerdown', start);
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => b.addEventListener(ev, cancel));
  b.addEventListener('contextmenu', (e) => e.preventDefault());
  return b;
}

function renderHome(root) {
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
  mountBib(bibArea, { size: 'big' });
  // Speech can only start after a tap on most phones: say hello when Bib is tapped or on first tap.
  const greet = () => { unlockAudio(); mood('happy'); say('hello'); };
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
go('home');

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
