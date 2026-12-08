// The lesson screen: Bib talks, shows moves, and runs the mini-games.

import { LESSONS, PLANETS, isUnlocked } from './lessons.js';
import { createBoard } from './board.js';
import {
  legalMoves, movesFor as rawMoves, canFinish, dangerSquares, knightPath,
  applyMove, isPromotion, inCheck, isCheckmate, kingSquare,
} from './chess.js';
import { mountBib, say, mood, silence } from './bib.js';
import { play } from './sfx.js';
import { getState, update } from './storage.js';
import { h, iconButton, topBar, wait, confetti, starsHTML } from './ui.js';
import { robotSVG } from './robot.js';

const whitesOf = (pos) => Object.keys(pos).filter((s) => pos[s][0] === 'w');

export function renderLesson(root, { planetId }, go) {
  const steps = LESSONS[planetId];
  const planetIndex = PLANETS.findIndex((p) => p.id === planetId);
  const planet = PLANETS[planetIndex];
  let stepIndex = 0;
  let mistakes = 0;
  let runId = 0;
  let hintTimer = null;

  root.innerHTML = '';
  const screen = h(`<section class="screen lesson" style="--p1:${planet.color[0]};--p2:${planet.color[1]}"></section>`);
  const bar = topBar({
    left: iconButton('🗺️', 'map', () => go('map')),
    onLangChange: () => renderLesson(root, { planetId }, go),
  });
  const dots = h('<div class="step-dots"></div>');
  steps.forEach(() => dots.appendChild(h('<i></i>')));
  const bibArea = h('<div class="bib-area"></div>');
  const boardWrap = h('<div class="board-wrap"></div>');
  const controls = h('<div class="controls"></div>');
  const battery = h('<div class="battery" hidden></div>');
  const replayBtn = iconButton('↺', 'replay', () => runStep(stepIndex), 'round-btn secondary');
  const nextBtn = iconButton('▶', 'next', () => next(), 'round-btn primary big');
  controls.append(battery, replayBtn, nextBtn);
  screen.append(bar, dots, bibArea, boardWrap, controls);
  root.appendChild(screen);

  mountBib(bibArea, { size: 'small' });
  const board = createBoard(boardWrap);

  function setControls({ next = false, replay = false } = {}) {
    nextBtn.hidden = !next;
    replayBtn.hidden = !replay;
    nextBtn.classList.toggle('pulse', next);
  }

  function updateDots() {
    [...dots.children].forEach((d, i) => {
      d.className = i < stepIndex ? 'done' : i === stepIndex ? 'now' : '';
    });
  }

  function clearHint() {
    clearTimeout(hintTimer);
    board.el.classList.remove('hint');
  }
  function armHint(id) {
    clearHint();
    hintTimer = setTimeout(() => {
      if (id !== runId) return;
      board.el.classList.add('hint');
      say('hint');
    }, 14000);
  }

  function next() {
    clearHint();
    if (stepIndex < steps.length - 1) {
      stepIndex++;
      runStep(stepIndex);
    } else {
      finish();
    }
  }

  // Animates one move on screen (castling rook, promotion, check marker included).
  // Returns the new position and what happened.
  async function animateMove(pos, from, move, { trail = false } = {}) {
    const code = pos[from];
    if (trail && code[1] === 'N') {
      board.clearMoves();
      await board.trail(knightPath(from, move.to));
      await wait(300);
    }
    const r = await board.move(from, move.to);
    play(r.captured ? 'capture' : 'move');
    if (move.castle) {
      await wait(150);
      await board.move(move.castle.rookFrom, move.castle.rookTo);
      play('move');
    }
    const promoted = isPromotion(code, move.to);
    const after = applyMove(pos, from, move);
    if (promoted) {
      play('transform');
      await board.promote(move.to, after[move.to]);
    }
    const bk = kingSquare(after, 'b');
    const check = !!bk && inCheck(after, 'b');
    board.markCheck(check ? bk : null);
    if (check) play('check');
    return { pos: after, ...r, promoted, check };
  }

  async function runStep(i, { quiet = false } = {}) {
    const id = ++runId;
    clearHint();
    silence();
    const step = steps[i];
    updateDots();
    setControls();
    battery.hidden = true;
    board.onTap(null);
    board.setPosition(step.position, step.stars || []);
    board.el.classList.toggle('glow-dark', step.glow === 'dark');
    board.el.classList.toggle('glow-light', step.glow === 'light');
    board.markTarget(step.target || null);

    if (step.type === 'say') {
      if (step.focus) board.pulse(step.focus);
      await say(step.line);
      if (id !== runId) return;
      setControls({ next: true });
    }

    if (step.type === 'demo') {
      const talking = say(step.line);
      let pos = { ...step.position };
      const opts = { castling: !!step.castling };
      const danger = () => { if (step.danger) board.showDanger([...dangerSquares(pos, 'w')]); };
      danger();
      await wait(800);
      if (step.show) {
        board.select(step.show);
        board.showMoves(legalMoves(pos, step.show, opts));
        await wait(1800);
        if (id !== runId) return;
      }
      for (const [from, to] of step.moves) {
        if (id !== runId) return;
        board.select(from);
        const moves = legalMoves(pos, from, opts);
        board.showMoves(moves);
        await wait(900);
        if (id !== runId) return;
        const move = moves.find((m) => m.to === to) || { to, capture: !!pos[to] };
        const r = await animateMove(pos, from, move, { trail: true });
        if (id !== runId) return;
        pos = r.pos;
        danger();
        if (to === step.target) board.markTarget(null);
        board.select(to);
        await wait(700);
      }
      if (id !== runId) return;
      board.select(null);
      await talking;
      if (id !== runId) return;
      setControls({ next: true, replay: true });
    }

    if (step.type === 'game') runGame(step, id, quiet);
  }

  // Goals: 'collect' (default: stars + bad robots), 'check', 'mate', 'castle', 'target' (one-move puzzles).
  function runGame(step, id, quiet) {
    const goal = step.goal || 'collect';
    const opts = { castling: !!step.castling };
    let pos = { ...step.position };
    const stars = new Set(step.stars || []);
    const keep = step.keep || [];
    const must = new Set(Object.keys(pos).filter((s) => pos[s][0] === 'b' && pos[s][1] !== 'K' && !keep.includes(s)));
    const single = whitesOf(pos).length === 1;
    let selected = single ? whitesOf(pos)[0] : null;
    let movesMade = 0;
    let busy = false;
    // In "hunt" puzzles the target may be a king, which can be caught like any robot.
    const logic = () => (step.target && pos[step.target]?.[1] === 'K' ? { ...pos, [step.target]: 'bP' } : pos);

    const showBattery = () => {
      if (!step.maxMoves) return;
      battery.hidden = false;
      battery.innerHTML = '';
      for (let k = 0; k < step.maxMoves; k++) battery.appendChild(h(`<i class="${k < step.maxMoves - movesMade ? 'on' : ''}"></i>`));
    };
    const refresh = () => {
      board.select(selected);
      if (selected) board.showMoves(legalMoves(logic(), selected, opts));
      else board.clearMoves();
      whitesOf(pos).forEach((s) => board.pulse(s, !selected));
      if (step.danger) board.showDanger([...dangerSquares(pos, 'w')]);
      showBattery();
    };
    refresh();
    if (!quiet) say(step.line);
    armHint(id);

    const celebrate = async (line, big = false) => {
      board.clearMoves();
      board.select(null);
      showBattery();
      await wait(350);
      play(big ? 'bigwin' : 'win');
      confetti(big ? 60 : 30);
      mood('dance', 2500);
      await say(line);
      if (id !== runId) return;
      setControls({ next: true });
    };
    const retry = async (line) => {
      mistakes++;
      board.clearMoves();
      play('oops');
      mood('oops', 2000);
      await say(line);
      if (id !== runId) return;
      await wait(400);
      if (id !== runId) return;
      runStep(stepIndex, { quiet: true });
    };

    board.onTap(async (target) => {
      if (busy || id !== runId) return;
      clearHint();

      // Tapping one of your own robots selects it.
      if (pos[target]?.[0] === 'w') {
        if (target === selected) board.wiggle(target);
        selected = target;
        play('tap');
        refresh();
        armHint(id);
        return;
      }
      if (!selected) {
        play('oops');
        mood('oops');
        say('pickPiece');
        armHint(id);
        return;
      }

      const piece = pos[selected];
      const move = legalMoves(logic(), selected, opts).find((m) => m.to === target);
      if (!move) {
        mistakes++;
        play('oops');
        board.flashSquare(target);
        board.wiggle(selected);
        mood('oops');
        // A king step that is only forbidden because of danger gets its own explanation.
        const intoDanger = piece[1] === 'K' && rawMoves(pos, selected).some((m) => m.to === target);
        say(intoDanger ? 'king_no' : 'oops');
        armHint(id);
        return;
      }

      busy = true;
      const from = selected;
      const r = await animateMove(pos, from, move);
      if (id !== runId) return;
      pos = r.pos;
      selected = single ? target : null;
      movesMade++;

      // One-move puzzles: right or try again.
      if (goal === 'check') { await (r.check ? celebrate('check_yes') : retry('check_no')); return; }
      if (goal === 'mate') {
        if (isCheckmate(pos, 'b')) await celebrate('mate_yes', true);
        else await retry(r.check ? 'mate_almost' : 'mate_no');
        return;
      }
      if (goal === 'castle') { await (move.castle ? celebrate('castle_yes') : retry('castle_no')); return; }
      if (goal === 'target') {
        if (target === step.target) { board.markTarget(null); await celebrate('hunt_yes'); }
        else await retry('hunt_no');
        return;
      }

      // Collect puzzles.
      if (r.captured) { must.delete(target); mood('happy', 900); }
      if (r.star) { stars.delete(target); setTimeout(() => play('star'), 120); mood('happy', 900); }
      if (r.promoted) say('promo_yes');

      if (stars.size === 0 && must.size === 0) { await celebrate('levelWin'); return; }

      // Can it still be finished? If not, gently restart this puzzle.
      const enemies = {};
      Object.keys(pos).forEach((s) => { if (pos[s][0] === 'b') enemies[s] = pos[s]; });
      const movesLeft = step.maxMoves ? step.maxMoves - movesMade : Infinity;
      const ok = canFinish({ piece: pos[target], at: target, enemies, stars, mustCapture: [...must], movesLeft });
      if (!ok) { await retry(step.maxMoves ? 'tooMany' : 'stuck'); return; }
      refresh();
      busy = false;
      armHint(id);
    });
  }

  function finish() {
    const earned = mistakes <= 1 ? 3 : mistakes <= 4 ? 2 : 1;
    const before = getState().progress.lessons[planetId];
    const firstTime = !before?.done;
    update((s) => {
      const l = s.progress.lessons[planetId] || { done: false, stars: 0, plays: 0 };
      l.done = true;
      l.stars = Math.max(l.stars || 0, earned);
      l.plays = (l.plays || 0) + 1;
      s.progress.lessons[planetId] = l;
      if (!s.garage.parts.includes(planet.part)) s.garage.parts.push(planet.part);
    });
    showReward(earned, firstTime);
  }

  function showReward(earned, firstTime) {
    silence();
    const nextPlanet = PLANETS[planetIndex + 1];
    const canNext = nextPlanet && nextPlanet.ready && isUnlocked(planetIndex + 1, getState().progress);
    const allDone = PLANETS.every((p) => !p.ready || getState().progress.lessons[p.id]?.done);
    const over = h(`
      <div class="reward">
        <div class="reward-stars">${starsHTML(earned)}</div>
        <div class="reward-robot ${firstTime ? 'new-part' : ''}">${robotSVG(getState().garage, { highlight: planet.part })}</div>
        <div class="reward-bib"></div>
        <div class="reward-btns"></div>
      </div>`);
    const btns = over.querySelector('.reward-btns');
    btns.append(
      iconButton('↺', 'again', () => { over.remove(); stepIndex = 0; mistakes = 0; runStep(0); }, 'round-btn secondary'),
      iconButton('🗺️', 'map', () => go('map'), 'round-btn secondary'),
    );
    if (canNext) btns.append(iconButton('▶', 'next planet', () => go('lesson', { planetId: nextPlanet.id }), 'round-btn primary big pulse'));
    screen.appendChild(over);
    mountBib(over.querySelector('.reward-bib'), { size: 'small' });
    play('bigwin');
    confetti(allDone ? 120 : 60);
    mood('dance', 3000);
    say(firstTime && allDone ? 'allDone' : firstTime ? 'lessonDone' : 'lessonAgain');
  }

  runStep(0);

  return () => { runId++; clearHint(); };
}
