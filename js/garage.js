// The garage: the child's robot, its color, and the piece style switch.

import { robotSVG, dogSVG, DOG_PARTS } from './robot.js';
import { mountBib, say, mood } from './bib.js';
import { getState, update } from './storage.js';
import { play } from './sfx.js';
import { h, iconButton, topBar } from './ui.js';
import { pieceSVG } from './pieces.js';

const COLORS = ['#4fc3f7', '#ff6b6b', '#7ee081', '#ffd23f', '#c69cff', '#ff9f43', '#ff8fc8', '#e0e6f0'];

export function renderGarage(root, _params, go) {
  root.innerHTML = '';
  const g = getState().garage;
  const screen = h('<section class="screen garage"></section>');
  const bar = topBar({
    left: iconButton('🏠', 'home', () => go('home')),
    onLangChange: () => renderGarage(root, {}, go),
  });
  const bibArea = h('<div class="bib-area"></div>');
  const robotBox = h(`<div class="garage-robot">${robotSVG(g)}</div>`);
  // Chip the robot dog, next to the child's robot. Tap him to hear him bark.
  const dogBox = h(`<button class="garage-dog" aria-label="Chip">${dogSVG(g)}</button>`);
  dogBox.addEventListener('click', () => {
    const hasDog = DOG_PARTS.some((p) => getState().garage.parts.includes(p));
    play(hasDog ? 'bark' : 'tap');
    dogBox.classList.remove('bounce'); void dogBox.offsetWidth; dogBox.classList.add('bounce');
    say(hasDog ? 'dog_tap' : 'dog_empty');
  });
  const pets = h('<div class="garage-pets"></div>');
  pets.append(robotBox, dogBox);
  const swatches = h('<div class="swatches"></div>');
  for (const c of COLORS) {
    const b = h(`<button class="swatch ${c === g.color ? 'on' : ''}" style="background:${c}" aria-label="${c}"></button>`);
    b.addEventListener('click', () => {
      play('beep');
      update((s) => { s.garage.color = c; });
      robotBox.innerHTML = robotSVG(getState().garage);
      robotBox.classList.remove('bounce'); void robotBox.offsetWidth; robotBox.classList.add('bounce');
      swatches.querySelectorAll('.swatch').forEach((x) => x.classList.toggle('on', x === b));
      mood('happy');
      say('garageColor');
    });
    swatches.appendChild(b);
  }

  // Piece style: robot or classic (shown as two pawns, no text needed)
  const styles = h('<div class="style-pick"></div>');
  for (const st of ['robot', 'classic']) {
    const b = h(`<button class="style-btn ${getState().settings.pieceStyle === st ? 'on' : ''}" aria-label="${st}">
      ${pieceSVG('wK', st)}${pieceSVG('wP', st)}</button>`);
    b.addEventListener('click', () => {
      play('beep');
      update((s) => { s.settings.pieceStyle = st; });
      styles.querySelectorAll('.style-btn').forEach((x) => x.classList.toggle('on', x === b));
      say(`style_${st}`);
    });
    styles.appendChild(b);
  }

  screen.append(bar, bibArea, pets, swatches, styles);
  root.appendChild(screen);
  mountBib(bibArea, { size: 'small' });
  say(g.parts.length ? 'garage' : 'garageEmpty');
}
