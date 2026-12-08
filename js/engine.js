// Full chess games against Bib: complete rules (castling rights, en passant, promotion,
// checkmate, stalemate, simple draws) and a robot opponent with three strengths.
// Promotion is always to a queen (simpler for a child).

import { movesFor, attackedBy, inCheck, xy, sq } from './chess.js';

const START = {
  a1: 'wR', b1: 'wN', c1: 'wB', d1: 'wQ', e1: 'wK', f1: 'wB', g1: 'wN', h1: 'wR',
  a8: 'bR', b8: 'bN', c8: 'bB', d8: 'bQ', e8: 'bK', f8: 'bB', g8: 'bN', h8: 'bR',
};
for (const f of 'abcdefgh') { START[`${f}2`] = 'wP'; START[`${f}7`] = 'bP'; }

const other = (c) => (c === 'w' ? 'b' : 'w');

export function newGame() {
  return { board: { ...START }, turn: 'w', castling: { wK: true, wQ: true, bK: true, bQ: true }, ep: null, quiet: 0 };
}

// Plays a move on a board copy (no legality check).
export function applyBoard(board, m) {
  const b = { ...board };
  const code = b[m.from];
  delete b[m.from];
  if (m.epCapture) delete b[m.epCapture];
  b[m.to] = code;
  if (m.castle) { b[m.castle.rookTo] = b[m.castle.rookFrom]; delete b[m.castle.rookFrom]; }
  if (code[1] === 'P' && (xy(m.to)[1] === 7 || xy(m.to)[1] === 0)) b[m.to] = `${code[0]}Q`;
  return b;
}

// Every legal move for the side to move: [{ from, to, capture, castle?, epCapture?, promo? }]
export function legal(state) {
  const { board, turn } = state;
  const out = [];
  for (const s of Object.keys(board)) {
    if (board[s][0] !== turn) continue;
    for (const m of movesFor(board, s)) out.push({ from: s, ...m });
  }
  // En passant
  if (state.ep) {
    const [ex, ey] = xy(state.ep);
    const dir = turn === 'w' ? 1 : -1;
    for (const dx of [-1, 1]) {
      const from = sq(ex + dx, ey - dir);
      if (from && board[from] === `${turn}P`) out.push({ from, to: state.ep, capture: true, epCapture: sq(ex, ey - dir) });
    }
  }
  // Castling
  const rank = turn === 'w' ? '1' : '8';
  if (board[`e${rank}`] === `${turn}K` && !inCheck(board, turn)) {
    const danger = attackedBy(board, other(turn));
    const sides = [
      { right: `${turn}K`, rook: `h${rank}`, empty: ['f', 'g'], safe: ['f', 'g'], to: `g${rank}`, rookTo: `f${rank}` },
      { right: `${turn}Q`, rook: `a${rank}`, empty: ['b', 'c', 'd'], safe: ['d', 'c'], to: `c${rank}`, rookTo: `d${rank}` },
    ];
    for (const sd of sides) {
      if (!state.castling[sd.right] || board[sd.rook] !== `${turn}R`) continue;
      if (sd.empty.some((f) => board[f + rank])) continue;
      if (sd.safe.some((f) => danger.has(f + rank))) continue;
      out.push({ from: `e${rank}`, to: sd.to, capture: false, castle: { rookFrom: sd.rook, rookTo: sd.rookTo } });
    }
  }
  return out
    .map((m) => ({ ...m, promo: board[m.from][1] === 'P' && (xy(m.to)[1] === 7 || xy(m.to)[1] === 0) }))
    .filter((m) => !inCheck(applyBoard(board, m), turn));
}

export function play(state, m) {
  const code = state.board[m.from];
  const board = applyBoard(state.board, m);
  const castling = { ...state.castling };
  if (code[1] === 'K') { castling[`${code[0]}K`] = false; castling[`${code[0]}Q`] = false; }
  const touch = (s) => {
    if (s === 'a1') castling.wQ = false;
    if (s === 'h1') castling.wK = false;
    if (s === 'a8') castling.bQ = false;
    if (s === 'h8') castling.bK = false;
  };
  touch(m.from); touch(m.to);
  let ep = null;
  if (code[1] === 'P' && Math.abs(xy(m.to)[1] - xy(m.from)[1]) === 2) {
    ep = sq(xy(m.from)[0], (xy(m.from)[1] + xy(m.to)[1]) / 2);
  }
  const quiet = m.capture || code[1] === 'P' ? 0 : state.quiet + 1;
  return { board, turn: other(state.turn), castling, ep, quiet };
}

function insufficient(board) {
  const rest = Object.values(board).filter((c) => c[1] !== 'K');
  return rest.length === 0 || (rest.length === 1 && (rest[0][1] === 'N' || rest[0][1] === 'B'));
}

// 'mate' | 'stalemate' | 'draw' | 'check' | 'play'   (for the side to move)
export function status(state) {
  const moves = legal(state);
  const check = inCheck(state.board, state.turn);
  if (!moves.length) return check ? 'mate' : 'stalemate';
  if (insufficient(state.board) || state.quiet >= 100) return 'draw';
  return check ? 'check' : 'play';
}

// ---------- Robot opponent ----------

const VAL = { P: 100, N: 300, B: 320, R: 500, Q: 900, K: 0 };
const CENTER = [0, 1, 2, 3, 3, 2, 1, 0];

// Score from white's point of view.
function evaluate(board) {
  let score = 0;
  for (const s of Object.keys(board)) {
    const c = board[s];
    const [x, y] = xy(s);
    let v = VAL[c[1]];
    if (c[1] === 'P') v += (c[0] === 'w' ? y - 1 : 6 - y) * 8 + (x >= 2 && x <= 5 ? 4 : 0);
    if (c[1] === 'N' || c[1] === 'B') v += (CENTER[x] + CENTER[y]) * 5;
    if (c[1] === 'Q') v += (CENTER[x] + CENTER[y]) * 2;
    score += c[0] === 'w' ? v : -v;
  }
  return score;
}

function ordered(state) {
  const { board } = state;
  return legal(state).sort((a, b) => {
    const va = (a.capture ? VAL[(board[a.to] || 'xP')[1]] * 10 - VAL[board[a.from][1]] : 0) + (a.promo ? 800 : 0);
    const vb = (b.capture ? VAL[(board[b.to] || 'xP')[1]] * 10 - VAL[board[b.from][1]] : 0) + (b.promo ? 800 : 0);
    return vb - va;
  });
}

const MATE = 100000;

// Negamax with alpha-beta. Returns score for the side to move.
function search(state, depth, alpha, beta, ply) {
  const moves = ordered(state);
  if (!moves.length) return inCheck(state.board, state.turn) ? -MATE + ply : 0;
  if (depth === 0) return quiesce(state, alpha, beta, 2);
  for (const m of moves) {
    const v = -search(play(state, m), depth - 1, -beta, -alpha, ply + 1);
    if (v >= beta) return v;
    if (v > alpha) alpha = v;
  }
  return alpha;
}

// Looks at captures a little further so the robot doesn't walk into simple traps.
function quiesce(state, alpha, beta, depth) {
  const stand = (state.turn === 'w' ? 1 : -1) * evaluate(state.board);
  if (stand >= beta || depth === 0) return stand;
  if (stand > alpha) alpha = stand;
  for (const m of ordered(state)) {
    if (!m.capture && !m.promo) continue;
    const v = -quiesce(play(state, m), -beta, -alpha, depth - 1);
    if (v >= beta) return v;
    if (v > alpha) alpha = v;
  }
  return alpha;
}

function bestMoves(state, depth, noise) {
  const scored = ordered(state).map((m) => {
    const v = -search(play(state, m), depth - 1, -Infinity, Infinity, 1);
    return { m, v: v + (Math.random() * 2 - 1) * noise };
  });
  scored.sort((a, b) => b.v - a.v);
  return scored;
}

// Level 1: sleepy (mostly random, likes captures). Level 2: normal. Level 3: clever.
export function chooseMove(state, level) {
  const moves = legal(state);
  if (!moves.length) return null;
  if (level <= 1) {
    const caps = moves.filter((m) => m.capture);
    if (caps.length && Math.random() < 0.5) return caps[Math.floor(Math.random() * caps.length)];
    return moves[Math.floor(Math.random() * moves.length)];
  }
  if (level === 2) {
    if (Math.random() < 0.15) return moves[Math.floor(Math.random() * moves.length)]; // sometimes a silly move
    return bestMoves(state, 1, 60)[0].m;
  }
  return bestMoves(state, 2, 12)[0].m;
}

// A good move for the child (used by the 💡 hint button).
export function hintMove(state) {
  const r = bestMoves(state, 2, 0);
  return r.length ? r[0].m : null;
}

// Pieces captured so far, per color, by comparing with the starting set.
export function captured(board) {
  const count = (b) => Object.values(b).reduce((a, c) => { a[c] = (a[c] || 0) + 1; return a; }, {});
  const now = count(board);
  const start = count(START);
  const out = { w: [], b: [] };
  for (const code of ['wQ', 'wR', 'wB', 'wN', 'wP', 'bQ', 'bR', 'bB', 'bN', 'bP']) {
    const missing = Math.max(0, (start[code] || 0) - (now[code] || 0));
    for (let i = 0; i < missing; i++) out[code[0]].push(code);
  }
  return out;
}
