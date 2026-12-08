// Chess rules for the lessons: piece moves, king safety, check, checkmate, castling, promotion.
// A board is a plain object: { e2: 'wP', d5: 'bP', ... }.
// Simplifications for teaching: enemy robots don't move in puzzles, kings can never be captured,
// and castling is only offered when a lesson step asks for it.

export const FILES = 'abcdefgh';

export function xy(sq) { return [FILES.indexOf(sq[0]), Number(sq[1]) - 1]; }
export function sq(x, y) { return x >= 0 && x < 8 && y >= 0 && y < 8 ? FILES[x] + (y + 1) : null; }

const LINES = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const DIAGS = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
const KNIGHT = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];

const other = (color) => (color === 'w' ? 'b' : 'w');

// Returns [{ to, capture }] for the piece on `from` (ignores king safety).
export function movesFor(board, from) {
  const code = board[from];
  if (!code) return [];
  const color = code[0];
  const type = code[1];
  const [x, y] = xy(from);
  const out = [];
  // Kings are never captured: they block like a wall.
  const capturable = (s) => board[s] && board[s][0] !== color && board[s][1] !== 'K';

  const slide = (dirs) => {
    for (const [dx, dy] of dirs) {
      for (let i = 1; i < 8; i++) {
        const s = sq(x + dx * i, y + dy * i);
        if (!s) break;
        if (!board[s]) { out.push({ to: s, capture: false }); continue; }
        if (capturable(s)) out.push({ to: s, capture: true });
        break;
      }
    }
  };
  const step = (deltas) => {
    for (const [dx, dy] of deltas) {
      const s = sq(x + dx, y + dy);
      if (!s) continue;
      if (!board[s]) out.push({ to: s, capture: false });
      else if (capturable(s)) out.push({ to: s, capture: true });
    }
  };

  switch (type) {
    case 'P': {
      const dir = color === 'w' ? 1 : -1;
      const startRank = color === 'w' ? 1 : 6;
      const one = sq(x, y + dir);
      if (one && !board[one]) {
        out.push({ to: one, capture: false });
        const two = sq(x, y + 2 * dir);
        if (y === startRank && two && !board[two]) out.push({ to: two, capture: false });
      }
      for (const dx of [-1, 1]) {
        const s = sq(x + dx, y + dir);
        if (s && capturable(s)) out.push({ to: s, capture: true });
      }
      break;
    }
    case 'R': slide(LINES); break;
    case 'B': slide(DIAGS); break;
    case 'Q': slide([...LINES, ...DIAGS]); break;
    case 'N': step(KNIGHT); break;
    case 'K': step([...LINES, ...DIAGS]); break;
  }
  return out;
}

// Squares a piece attacks (where it could capture). Unlike movesFor, this includes
// squares with pieces of its own color (so "protected" robots count), and pawns only attack diagonally.
export function attacksFrom(board, from) {
  const code = board[from];
  if (!code) return [];
  const color = code[0];
  const type = code[1];
  const [x, y] = xy(from);
  const out = [];
  const slide = (dirs) => {
    for (const [dx, dy] of dirs) {
      for (let i = 1; i < 8; i++) {
        const s = sq(x + dx * i, y + dy * i);
        if (!s) break;
        out.push(s);
        if (board[s]) break;
      }
    }
  };
  const step = (deltas) => deltas.forEach(([dx, dy]) => { const s = sq(x + dx, y + dy); if (s) out.push(s); });
  switch (type) {
    case 'P': { const dir = color === 'w' ? 1 : -1; step([[-1, dir], [1, dir]]); break; }
    case 'R': slide(LINES); break;
    case 'B': slide(DIAGS); break;
    case 'Q': slide([...LINES, ...DIAGS]); break;
    case 'N': step(KNIGHT); break;
    case 'K': step([...LINES, ...DIAGS]); break;
  }
  return out;
}

// All squares attacked by pieces of `color`.
export function attackedBy(board, color) {
  const set = new Set();
  for (const s of Object.keys(board)) if (board[s][0] === color) attacksFrom(board, s).forEach((a) => set.add(a));
  return set;
}

export function kingSquare(board, color) {
  return Object.keys(board).find((s) => board[s] === `${color}K`) || null;
}

export function inCheck(board, color) {
  const k = kingSquare(board, color);
  return !!k && attackedBy(board, other(color)).has(k);
}

// Plays a move on a copy of the board. Handles castling (rook jumps) and promotion (pawn → queen).
export function applyMove(board, from, move) {
  const b = { ...board };
  const code = b[from];
  delete b[from];
  if (move.epCapture) delete b[move.epCapture];
  b[move.to] = code;
  if (move.castle) {
    b[move.castle.rookTo] = b[move.castle.rookFrom];
    delete b[move.castle.rookFrom];
  }
  if (code[1] === 'P' && (xy(move.to)[1] === 7 || xy(move.to)[1] === 0)) {
    b[move.to] = `${code[0]}Q`;
  }
  return b;
}

export function isPromotion(code, to) {
  return code[1] === 'P' && xy(to)[1] === (code[0] === 'w' ? 7 : 0);
}

// Legal moves: like movesFor, but a move may never leave your own king where it could be captured.
// With { castling: true }, a king on its start square can also castle with a rook that is still home.
export function legalMoves(board, from, { castling = false } = {}) {
  const code = board[from];
  if (!code) return [];
  const color = code[0];
  const moves = movesFor(board, from).filter((m) => {
    const after = applyMove(board, from, m);
    if (code[1] === 'K') return !attackedBy(after, other(color)).has(m.to);
    return !inCheck(after, color);
  });

  if (castling && code[1] === 'K') {
    const rank = color === 'w' ? '1' : '8';
    if (from === `e${rank}`) {
      const danger = attackedBy(board, other(color));
      const sides = [
        { rook: `h${rank}`, empty: ['f', 'g'], safe: ['e', 'f', 'g'], to: `g${rank}`, rookTo: `f${rank}` },
        { rook: `a${rank}`, empty: ['b', 'c', 'd'], safe: ['e', 'd', 'c'], to: `c${rank}`, rookTo: `d${rank}` },
      ];
      for (const s of sides) {
        if (board[s.rook] !== `${color}R`) continue;
        if (s.empty.some((f) => board[f + rank])) continue;
        if (s.safe.some((f) => danger.has(f + rank))) continue;
        moves.push({ to: s.to, capture: false, castle: { rookFrom: s.rook, rookTo: s.rookTo } });
      }
    }
  }
  return moves;
}

// Can `color` make any move that gets its king out of check?
export function hasEscape(board, color) {
  for (const s of Object.keys(board)) {
    if (board[s][0] !== color) continue;
    for (const m of movesFor(board, s)) {
      if (!inCheck(applyMove(board, s, m), color)) return true;
    }
  }
  return false;
}

export function isCheckmate(board, color) {
  return inCheck(board, color) && !hasEscape(board, color);
}

// Squares that would be dangerous for the king of `color` (computed without the king on the board,
// so a rook's line doesn't stop at the king).
export function dangerSquares(board, color) {
  const b = {};
  for (const s of Object.keys(board)) if (!(board[s][0] === color && board[s][1] === 'K')) b[s] = board[s];
  return attackedBy(b, other(color));
}

// The squares a knight passes through for its "L": two straight, then one to the side.
export function knightPath(from, to) {
  const [x, y] = xy(from);
  const [tx, ty] = xy(to);
  const dx = tx - x;
  const dy = ty - y;
  if (Math.abs(dy) === 2) return [sq(x, y + dy / 2), sq(x, ty), to];
  return [sq(x + dx / 2, y), sq(tx, y), to];
}

// Can the player's single piece still finish the puzzle?
// Goal: collect every star and capture every enemy listed in `mustCapture`,
// within `movesLeft` moves (Infinity = no limit). Enemies never move. Pawns promote to queens.
export function canFinish({ piece, at, enemies, stars, mustCapture, movesLeft = Infinity }) {
  const enemyList = Object.keys(enemies);
  const starList = [...stars];
  const mustMask = enemyList.reduce((m, s, i) => (mustCapture.includes(s) ? m | (1 << i) : m), 0);
  const allStars = (1 << starList.length) - 1;
  const allEnemies = (1 << enemyList.length) - 1;

  const key = (n) => `${n.pos}|${n.piece}|${n.sMask}|${n.eMask}`;
  const start = { pos: at, piece, sMask: allStars, eMask: allEnemies, d: 0 };
  const done = (n) => n.sMask === 0 && (n.eMask & mustMask) === 0;
  if (done(start)) return true;

  const seen = new Set([key(start)]);
  const queue = [start];
  let guard = 0;
  while (queue.length && guard++ < 50000) {
    const n = queue.shift();
    if (n.d >= movesLeft) continue;
    const board = { [n.pos]: n.piece };
    enemyList.forEach((s, i) => { if (n.eMask & (1 << i)) board[s] = enemies[s]; });
    for (const m of legalMoves(board, n.pos)) {
      let sMask = n.sMask;
      let eMask = n.eMask;
      const si = starList.indexOf(m.to);
      if (si >= 0) sMask &= ~(1 << si);
      const ei = enemyList.indexOf(m.to);
      if (m.capture && ei >= 0) eMask &= ~(1 << ei);
      const nextPiece = isPromotion(n.piece, m.to) ? `${n.piece[0]}Q` : n.piece;
      const next = { pos: m.to, piece: nextPiece, sMask, eMask, d: n.d + 1 };
      if (done(next)) return true;
      const k = key(next);
      if (!seen.has(k)) { seen.add(k); queue.push(next); }
    }
  }
  return false;
}
