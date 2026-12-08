// Real chess games against Bib: pick a strength, play with white, hint and undo buttons.
// The game in progress is saved after every move, so it continues after closing the app.

import { newGame, legal, play, status, chooseMove, hintMove, captured } from './engine.js';
import { inCheck, kingSquare, movesFor } from './chess.js';
import { createBoard } from './board.js';
import { pieceSVG } from './pieces.js';
import { mountBib, say, mood, silence } from './bib.js';
import { play as sfx } from './sfx.js';
import { getState, update } from './storage.js';
import { h, iconButton, topBar, wait, confetti } from './ui.js';

const LEVELS = [
  { id: 1, face: '😴', color: ['#a5f3e8', '#0ca678'] },
  { id: 2, face: '🙂', color: ['#7fd8ff', '#1c7ed6'] },
  { id: 3, face: '🤓', color: ['#ff8fc8', '#d6336c'] },
];

const chance = (p) => Math.random() < p;

function games() { return getState().games; }

// ---------- Level picker ----------
export function renderPlay(root, _params, go) {
  root.innerHTML = '';
  const screen = h('<section class="screen play-pick"></section>');
  const bar = topBar({
    left: iconButton('🏠', 'home', () => go('home')),
    onLangChange: () => renderPlay(root, {}, go),
  });
  const bibArea = h('<div class="bib-area"></div>');
  const list = h('<div class="levels"></div>');

  const cur = games().current;
  if (cur) {
    const lv = LEVELS.find((l) => l.id === cur.level) || LEVELS[0];
    const c = h(`<button class="level-card continue" style="--p1:${lv.color[0]};--p2:${lv.color[1]}" aria-label="continue">
      <span class="lv-face">${lv.face}</span><span class="lv-go">▶</span></button>`);
    c.addEventListener('click', () => { sfx('beep'); renderGame(root, { level: cur.level, resume: true }, go); });
    list.appendChild(c);
  }

  for (const lv of LEVELS) {
    const rec = games().levels[lv.id] || { wins: 0, played: 0 };
    const stars = '★'.repeat(lv.id) + '<span class="off">' + '★'.repeat(3 - lv.id) + '</span>';
    const c = h(`<button class="level-card" style="--p1:${lv.color[0]};--p2:${lv.color[1]}" aria-label="level ${lv.id}">
      <span class="lv-face">${lv.face}</span>
      <span class="lv-stars">${stars}</span>
      <span class="lv-trophies">${rec.wins ? `🏆 × ${rec.wins}` : ''}</span></button>`);
    c.addEventListener('click', () => { sfx('beep'); renderGame(root, { level: lv.id }, go); });
    list.appendChild(c);
  }

  screen.append(bar, bibArea, list);
  root.appendChild(screen);
  mountBib(bibArea, { size: 'small' });
  say(cur ? 'game_pick_resume' : 'game_pick');
}

// ---------- Game ----------
function renderGame(root, { level, resume = false }, go) {
  silence();
  root.innerHTML = '';
  const lv = LEVELS.find((l) => l.id === level);
  const screen = h(`<section class="screen lesson game" style="--p1:${lv.color[0]};--p2:${lv.color[1]}"></section>`);
  let alive = true;
  const leave = (fn) => () => { alive = false; fn(); };
  const bar = topBar({
    left: iconButton('⬅️', 'back', leave(() => renderPlay(root, {}, go))),
    onLangChange: () => { alive = false; renderGame(root, { level, resume: true }, go); },
  });
  const bibArea = h('<div class="bib-area"></div>');
  const trayTop = h('<div class="tray"></div>');
  const boardWrap = h('<div class="board-wrap"></div>');
  const trayBottom = h('<div class="tray"></div>');
  const controls = h('<div class="controls"></div>');
  screen.append(bar, bibArea, trayTop, boardWrap, trayBottom, controls);
  root.appendChild(screen);
  mountBib(bibArea, { size: 'small' });
  const board = createBoard(boardWrap);

  // History of positions (for undo) and of moves (for saving).
  let states = [newGame()];
  let moves = [];
  if (resume && games().current?.level === level) {
    for (const mv of games().current.moves) {
      const s = states[states.length - 1];
      const m = legal(s).find((x) => x.from === mv.from && x.to === mv.to);
      if (!m) break;
      states.push(play(s, m));
      moves.push({ from: m.from, to: m.to });
    }
  }
  const cur = () => states[states.length - 1];
  let selected = null;
  let busy = false;
  let over = false;

  const save = () => update((s) => { s.games.current = over ? null : { level, moves }; });

  const undoBtn = iconButton('↩️', 'undo', () => undo(), 'round-btn secondary');
  const hintBtn = iconButton('💡', 'hint', () => hint(), 'round-btn secondary');
  const againBtn = iconButton('🔁', 'new game', () => { update((s) => { s.games.current = null; }); renderGame(root, { level }, go); }, 'round-btn primary big pulse');
  const homeBtn = iconButton('🏠', 'home', leave(() => go('home')), 'round-btn secondary');
  const setControls = () => {
    controls.innerHTML = '';
    if (over) controls.append(homeBtn, undoBtn, againBtn);
    else controls.append(undoBtn, hintBtn);
    undoBtn.hidden = states.length < 2;
  };

  const drawTrays = () => {
    const c = captured(cur().board);
    // Top tray: my robots that Bib took. Bottom tray: Bib's robots that I took.
    const style = getState().settings.pieceStyle;
    trayTop.innerHTML = c.w.map((p) => pieceSVG(p, style)).join('');
    trayBottom.innerHTML = c.b.map((p) => pieceSVG(p, style)).join('');
  };

  const showCheck = () => {
    const s = cur();
    board.markCheck(inCheck(s.board, s.turn) ? kingSquare(s.board, s.turn) : null);
  };

  const redraw = () => {
    board.setPosition(cur().board);
    const last = moves[moves.length - 1];
    if (last) board.markLast(last.from, last.to);
    showCheck();
    drawTrays();
    selected = null;
    setControls();
  };

  async function animate(m) {
    const before = cur();
    const code = before.board[m.from];
    const r = await board.move(m.from, m.to);
    if (m.epCapture) board.remove(m.epCapture);
    if (m.castle) { await board.move(m.castle.rookFrom, m.castle.rookTo); }
    sfx(m.capture ? 'capture' : 'move');
    states.push(play(before, m));
    moves.push({ from: m.from, to: m.to });
    if (m.promo) { sfx('transform'); await board.promote(m.to, `${code[0]}Q`); }
    board.markLast(m.from, m.to);
    showCheck();
    drawTrays();
    if (inCheck(cur().board, cur().turn)) sfx('check');
    return r;
  }

  // Returns true if the game is over.
  async function checkEnd() {
    const st = status(cur());
    if (st === 'play' || st === 'check') return false;
    over = true;
    board.clearMoves();
    board.select(null);
    const kidWon = st === 'mate' && cur().turn === 'b';
    update((s) => {
      const rec = s.games.levels[level] || { wins: 0, played: 0 };
      rec.played++;
      if (kidWon) rec.wins++;
      s.games.levels[level] = rec;
      s.games.current = null;
    });
    setControls();
    if (kidWon) {
      sfx('bigwin'); confetti(120); mood('dance', 4000);
      await say('game_win');
    } else if (st === 'mate') {
      sfx('oops'); mood('happy', 2500);
      await say('game_lose');
    } else {
      sfx('beep'); mood('oops', 2000);
      await say(st === 'stalemate' ? 'game_stalemate' : 'game_draw');
    }
    return true;
  }

  function showSelection() {
    board.select(selected);
    if (!selected) { board.clearMoves(); return; }
    board.showMoves(legal(cur()).filter((m) => m.from === selected));
  }

  async function bibTurn() {
    busy = true;
    mood('thinking', 1500);
    const t0 = Date.now();
    await wait(60); // let the screen update before thinking
    const m = chooseMove(cur(), level);
    await wait(Math.max(0, 800 - (Date.now() - t0)));
    if (!alive || !m) return;
    const r = await animate(m);
    if (!alive) return;
    save();
    if (await checkEnd()) { busy = false; return; }
    if (inCheck(cur().board, 'w')) say('bib_check');
    else if (m.promo) say('bib_promo');
    else if (r.captured || m.epCapture) { if (chance(0.5)) say('bib_capture'); }
    setControls();
    busy = false;
  }

  async function kidMove(m) {
    busy = true;
    selected = null;
    board.select(null);
    board.clearMoves();
    const r = await animate(m);
    if (!alive) return;
    save();
    if (await checkEnd()) { busy = false; return; }
    if (inCheck(cur().board, 'b')) { mood('oops'); say('kid_check'); }
    else if (m.promo) say('promo_yes');
    else if (r.captured || m.epCapture) { mood('oops'); if (chance(0.6)) say('kid_capture'); }
    await wait(250);
    if (!alive) return;
    await bibTurn();
  }

  board.onTap(async (target) => {
    if (busy || over || cur().turn !== 'w') return;
    const s = cur();
    if (s.board[target]?.[0] === 'w') {
      selected = target === selected ? null : target;
      sfx('tap');
      showSelection();
      return;
    }
    if (!selected) { sfx('oops'); say('pickPiece'); return; }
    const m = legal(s).find((x) => x.from === selected && x.to === target);
    if (m) { await kidMove(m); return; }
    // Not allowed: explain why when it's about the king.
    sfx('oops');
    board.flashSquare(target);
    board.wiggle(selected);
    const wouldBeMove = movesFor(s.board, selected).some((x) => x.to === target);
    if (wouldBeMove && inCheck(s.board, 'w')) say('game_in_check');
    else if (wouldBeMove) say(s.board[selected][1] === 'K' ? 'king_no' : 'game_protect_king');
    else say('oops');
  });

  function undo() {
    if (busy || states.length < 2) return;
    // Go back to the last position where it was my turn, before my last move.
    let i = states.length - 2;
    while (i > 0 && states[i].turn !== 'w') i--;
    states = states.slice(0, i + 1);
    moves = moves.slice(0, i);
    over = false;
    save();
    redraw();
    sfx('beep');
    say('game_undo');
  }

  function hint() {
    if (busy || over || cur().turn !== 'w') return;
    const m = hintMove(cur());
    if (!m) return;
    selected = m.from;
    board.select(m.from);
    board.showMoves([m]);
    board.flashSquare(m.to, 'trail');
    sfx('beep');
    say('game_hint');
  }

  redraw();
  if (resume && moves.length) say('game_resume');
  else say('game_start');
  // If the saved game stopped on Bib's turn, let Bib play.
  if (cur().turn === 'b') bibTurn();
  else checkEnd();

  return () => { alive = false; };
}
