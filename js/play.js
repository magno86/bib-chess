// Real chess games: against Bib (three strengths) or two players on one phone ("play with Daddy").
// Hint and undo buttons; the game in progress is saved after every move.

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
// Two players on one phone: Bib is only the referee.
const DUO = { id: 'duo', face: '👨‍👦', color: ['#ffe066', '#f08c00'] };
const levelInfo = (id) => (id === 'duo' ? DUO : LEVELS.find((l) => l.id === id) || LEVELS[0]);

const chance = (p) => Math.random() < p;

function games() { return getState().games; }

// ---------- Level picker ----------
export function renderPlay(root, _params, go) {
  root.innerHTML = '';
  const style = getState().settings.pieceStyle;
  const screen = h('<section class="screen play-pick"></section>');
  const bar = topBar({
    left: iconButton('🏠', 'home', () => go('home')),
    onLangChange: () => renderPlay(root, {}, go),
  });
  const bibArea = h('<div class="bib-area"></div>');
  const list = h('<div class="levels"></div>');

  const cur = games().current;
  if (cur) {
    const lv = levelInfo(cur.level);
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

  // Two players: white king vs black king, with the score of past games.
  const duo = games().duo || { white: 0, black: 0, draws: 0 };
  const score = duo.white || duo.black || duo.draws ? `${pieceSVG('wK', style)}${duo.white} · ${pieceSVG('bK', style)}${duo.black}` : '';
  const d = h(`<button class="level-card duo" style="--p1:${DUO.color[0]};--p2:${DUO.color[1]}" aria-label="two players">
    <span class="lv-face">${DUO.face}</span>
    <span class="lv-kings">${pieceSVG('wK', style)}<b>⚔</b>${pieceSVG('bK', style)}</span>
    <span class="lv-trophies duo-score">${score}</span></button>`);
  d.addEventListener('click', () => { sfx('beep'); renderGame(root, { level: 'duo' }, go); });
  list.appendChild(d);

  screen.append(bar, bibArea, list);
  root.appendChild(screen);
  mountBib(bibArea, { size: 'small' });
  say(cur ? 'game_pick_resume' : 'game_pick');
}

// ---------- Game ----------
function renderGame(root, { level, resume = false }, go) {
  silence();
  root.innerHTML = '';
  const duo = level === 'duo';
  const lv = levelInfo(level);
  const style = getState().settings.pieceStyle;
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
  // Whose robots can be moved by tapping right now.
  const myTurn = () => duo || cur().turn === 'w';
  let selected = null;
  let busy = false;
  let over = false;

  const save = () => update((s) => { s.games.current = over ? null : { level, moves }; });

  const undoBtn = iconButton('↩️', 'undo', () => undo(), 'round-btn secondary');
  const hintBtn = iconButton('💡', 'hint', () => hint(), 'round-btn secondary');
  const againBtn = iconButton('🔁', 'new game', () => { update((s) => { s.games.current = null; }); renderGame(root, { level }, go); }, 'round-btn primary big pulse');
  const homeBtn = iconButton('🏠', 'home', leave(() => go('home')), 'round-btn secondary');
  // In two-player games, a big king shows whose turn it is.
  const turnBadge = h('<div class="turn-badge" aria-live="polite"></div>');
  const updateTurn = () => {
    const t = cur().turn;
    turnBadge.innerHTML = pieceSVG(`${t}K`, style);
    turnBadge.classList.toggle('black', t === 'b');
    trayTop.classList.toggle('turn', duo && !over && t === 'b');
    trayBottom.classList.toggle('turn', duo && !over && t === 'w');
  };
  const setControls = () => {
    controls.innerHTML = '';
    if (over) controls.append(homeBtn, undoBtn, againBtn);
    else if (duo) controls.append(undoBtn, turnBadge, hintBtn);
    else controls.append(undoBtn, hintBtn);
    undoBtn.hidden = states.length < 2;
    updateTurn();
  };

  const drawTrays = () => {
    const c = captured(cur().board);
    // Top tray: white robots captured by black. Bottom tray: black robots captured by white.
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
    updateTurn();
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
    const winner = st === 'mate' ? (cur().turn === 'w' ? 'black' : 'white') : null;
    update((s) => {
      if (duo) {
        const rec = s.games.duo || { white: 0, black: 0, draws: 0 };
        if (winner) rec[winner]++; else rec.draws++;
        s.games.duo = rec;
      } else {
        const rec = s.games.levels[level] || { wins: 0, played: 0 };
        rec.played++;
        if (winner === 'white') rec.wins++;
        s.games.levels[level] = rec;
      }
      s.games.current = null;
    });
    setControls();
    if (duo && winner) {
      sfx('bigwin'); confetti(120); mood('dance', 4000);
      await say(winner === 'white' ? 'duo_win_white' : 'duo_win_black');
    } else if (winner === 'white') {
      sfx('bigwin'); confetti(120); mood('dance', 4000);
      await say('game_win');
    } else if (winner === 'black') {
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

  async function playerMove(m) {
    busy = true;
    selected = null;
    board.select(null);
    board.clearMoves();
    const r = await animate(m);
    if (!alive) return;
    save();
    if (await checkEnd()) { busy = false; return; }

    if (duo) {
      // Bib is the referee: comments now and then, and says whose turn it is.
      if (inCheck(cur().board, cur().turn)) say('duo_check');
      else if (m.promo) say('promo_yes');
      else if ((r.captured || m.epCapture) && chance(0.5)) say('duo_capture');
      else say(cur().turn === 'w' ? 'duo_turn_w' : 'duo_turn_b');
      setControls();
      busy = false;
      return;
    }

    if (inCheck(cur().board, 'b')) { mood('oops'); say('kid_check'); }
    else if (m.promo) say('promo_yes');
    else if (r.captured || m.epCapture) { mood('oops'); if (chance(0.6)) say('kid_capture'); }
    await wait(250);
    if (!alive) return;
    await bibTurn();
  }

  board.onTap(async (target) => {
    if (busy || over || !myTurn()) return;
    const s = cur();
    const turn = s.turn;
    if (s.board[target]?.[0] === turn) {
      selected = target === selected ? null : target;
      sfx('tap');
      showSelection();
      return;
    }
    // In two-player games, tapping the other side's robot means it's not their turn.
    if (duo && !selected && s.board[target]) {
      sfx('oops');
      say(turn === 'w' ? 'duo_turn_w' : 'duo_turn_b');
      return;
    }
    if (!selected) { sfx('oops'); say('pickPiece'); return; }
    const m = legal(s).find((x) => x.from === selected && x.to === target);
    if (m) { await playerMove(m); return; }
    // Not allowed: explain why when it's about the king.
    sfx('oops');
    board.flashSquare(target);
    board.wiggle(selected);
    const wouldBeMove = movesFor(s.board, selected).some((x) => x.to === target);
    if (wouldBeMove && inCheck(s.board, turn)) say('game_in_check');
    else if (wouldBeMove) say(s.board[selected][1] === 'K' ? 'king_no' : 'game_protect_king');
    else say('oops');
  });

  function undo() {
    if (busy || states.length < 2) return;
    let i = states.length - 2;
    // Against Bib: go back to before my last move (also undoing Bib's reply). Two players: one move back.
    if (!duo) while (i > 0 && states[i].turn !== 'w') i--;
    states = states.slice(0, i + 1);
    moves = moves.slice(0, i);
    over = false;
    save();
    redraw();
    sfx('beep');
    say('game_undo');
  }

  function hint() {
    if (busy || over || !myTurn()) return;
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
  if (resume && moves.length) say(duo ? 'duo_resume' : 'game_resume');
  else say(duo ? 'duo_start' : 'game_start');
  // If the saved game stopped on Bib's turn, let Bib play.
  if (!duo && cur().turn === 'b') bibTurn();
  else checkEnd();

  return () => { alive = false; };
}
