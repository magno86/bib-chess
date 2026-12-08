// The chess board on screen: squares, pieces, stars, green move lights, animations.

import { xy, sq } from './chess.js';
import { pieceSVG } from './pieces.js';
import { getState } from './storage.js';

const STAR_SVG = `<svg viewBox="0 0 100 100"><path d="M50 8 L62 37 L94 39 L69 59 L77 91 L50 74 L23 91 L31 59 L6 39 L38 37 Z" fill="#ffd23f" stroke="#c98a00" stroke-width="5" stroke-linejoin="round"/><circle cx="41" cy="48" r="4" fill="#5a3b00"/><circle cx="59" cy="48" r="4" fill="#5a3b00"/><path d="M42 60 Q50 67 58 60" stroke="#5a3b00" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;

function place(el, square) {
  const [x, y] = xy(square);
  el.style.left = `${x * 12.5}%`;
  el.style.top = `${(7 - y) * 12.5}%`;
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export function createBoard(container) {
  const el = document.createElement('div');
  el.className = 'board';
  const grid = document.createElement('div');
  grid.className = 'grid';
  for (let y = 7; y >= 0; y--) {
    for (let x = 0; x < 8; x++) {
      const s = document.createElement('div');
      s.className = `sq ${(x + y) % 2 ? 'light' : 'dark'}`;
      s.dataset.sq = sq(x, y);
      grid.appendChild(s);
    }
  }
  const layer = document.createElement('div');
  layer.className = 'layer';
  el.append(grid, layer);
  container.appendChild(el);

  let tapHandler = null;
  const pieces = new Map(); // square -> element
  const stars = new Map();
  let dots = [];

  grid.addEventListener('pointerdown', (e) => {
    const s = e.target.closest('[data-sq]');
    if (s && tapHandler) tapHandler(s.dataset.sq);
  });

  function addPiece(square, code) {
    const p = document.createElement('div');
    p.className = `piece ${code[0] === 'b' ? 'enemy' : 'mine'}`;
    p.innerHTML = pieceSVG(code, getState().settings.pieceStyle);
    place(p, square);
    layer.appendChild(p);
    pieces.set(square, p);
  }

  function addStar(square) {
    const st = document.createElement('div');
    st.className = 'star';
    st.innerHTML = STAR_SVG;
    place(st, square);
    layer.appendChild(st);
    stars.set(square, st);
  }

  const api = {
    el,
    onTap(fn) { tapHandler = fn; },

    // Red squares: where a bad robot could capture the king.
    showDanger(squares = []) {
      const set = new Set(squares);
      grid.querySelectorAll('.sq').forEach((s) => s.classList.toggle('danger', set.has(s.dataset.sq)));
    },

    // Coin badges on pieces (piece values): { e4: 5, d1: 9 }.
    setLabels(labels = {}) {
      layer.querySelectorAll('.coin').forEach((c) => c.remove());
      for (const [square, text] of Object.entries(labels)) {
        const c = document.createElement('div');
        c.className = 'coin';
        c.innerHTML = `<span>${text}</span>`;
        place(c, square);
        layer.appendChild(c);
      }
    },

    // Glowing squares (e.g. the four middle squares).
    highlight(squares = []) {
      const set = new Set(squares);
      grid.querySelectorAll('.sq').forEach((s) => s.classList.toggle('hl', set.has(s.dataset.sq)));
    },

    // A pulsing target ring around the robot that must be captured.
    markTarget(square = null) {
      layer.querySelectorAll('.target-ring').forEach((t) => t.remove());
      if (!square) return;
      const t = document.createElement('div');
      t.className = 'target-ring';
      place(t, square);
      layer.appendChild(t);
    },

    // Removes a piece (en passant capture).
    remove(square) {
      const p = pieces.get(square);
      if (!p) return;
      pieces.delete(square);
      p.classList.add('zap');
      setTimeout(() => p.remove(), 450);
    },

    // Soft yellow on the last move's squares, so the child sees what Bib just did.
    markLast(from = null, to = null) {
      grid.querySelectorAll('.sq').forEach((s) => s.classList.toggle('last', s.dataset.sq === from || s.dataset.sq === to));
    },

    // Red pulsing square under a king in check.
    markCheck(square = null) {
      grid.querySelectorAll('.sq').forEach((s) => s.classList.toggle('check', s.dataset.sq === square));
    },

    // Pawn → queen transformation with a sparkle.
    async promote(square, code) {
      const p = pieces.get(square);
      if (!p) return;
      p.classList.add('promote');
      await wait(450);
      p.innerHTML = pieceSVG(code, getState().settings.pieceStyle);
      await wait(550);
      p.classList.remove('promote');
    },

    // Lights up squares one after another (the knight's L path).
    async trail(squares) {
      for (const square of squares) {
        const s = grid.querySelector(`[data-sq="${square}"]`);
        if (!s) continue;
        s.classList.remove('trail'); void s.offsetWidth; s.classList.add('trail');
        setTimeout(() => s.classList.remove('trail'), 1600);
        await wait(280);
      }
    },

    setPosition(position = {}, starList = []) {
      api.showDanger([]);
      api.markCheck(null);
      api.markLast(null, null);
      api.highlight([]);
      layer.innerHTML = '';
      pieces.clear(); stars.clear(); dots = [];
      starList.forEach(addStar);
      Object.entries(position).forEach(([s, c]) => addPiece(s, c));
    },

    showMoves(moves) {
      api.clearMoves();
      for (const m of moves) {
        const d = document.createElement('div');
        d.className = `dot ${m.capture ? 'capture' : ''}`;
        place(d, m.to);
        layer.appendChild(d);
        dots.push(d);
      }
    },

    clearMoves() { dots.forEach((d) => d.remove()); dots = []; },

    select(square) {
      pieces.forEach((p) => p.classList.remove('selected'));
      if (square && pieces.get(square)) pieces.get(square).classList.add('selected');
    },

    pulse(square, on = true) {
      const p = pieces.get(square);
      if (p) p.classList.toggle('pulse', on);
    },

    wiggle(square) {
      const p = pieces.get(square);
      if (!p) return;
      p.classList.remove('wiggle'); void p.offsetWidth; p.classList.add('wiggle');
    },

    flashSquare(square, cls = 'flash-bad') {
      const s = grid.querySelector(`[data-sq="${square}"]`);
      if (!s) return;
      s.classList.remove(cls); void s.offsetWidth; s.classList.add(cls);
    },

    // Animates a move. Returns { captured: bool, star: bool }.
    async move(from, to) {
      const p = pieces.get(from);
      if (!p) return { captured: false, star: false };
      api.clearMoves();
      const victim = pieces.get(to);
      pieces.delete(from);
      p.classList.add('moving');
      place(p, to);
      await wait(380);
      p.classList.remove('moving');
      let captured = false;
      if (victim && victim !== p) {
        captured = true;
        victim.classList.add('zap');
        setTimeout(() => victim.remove(), 450);
      }
      pieces.set(to, p);
      let star = false;
      const st = stars.get(to);
      if (st) {
        star = true;
        stars.delete(to);
        st.classList.add('collect');
        setTimeout(() => st.remove(), 600);
      }
      return { captured, star };
    },
  };
  return api;
}
