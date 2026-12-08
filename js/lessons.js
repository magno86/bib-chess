// Planets (one per piece) and the lesson steps on each planet.
//
// Step types:
//   say  – Bib talks; optional board position to look at; `focus` makes a piece pulse.
//   demo – Bib talks while showing moves: `show` lights up a piece's moves, `moves` are played in order.
//          `glow: 'dark' | 'light'` makes all squares of that color glow (bishop color rule).
//   `danger: true` (demo or game) paints red the squares where a bad robot could capture the king.
//   Knight moves in demos show their L path automatically. Pawns reaching the end become queens.
//   `castling: true` lets the king castle. `goal: 'check' | 'mate' | 'castle'` makes a one-move puzzle
//   (any other move restarts it). With several white pieces the child taps a piece first.
//   `goal: 'target'` + `target: 'e6'`: capture the robot with the red target ring (even a king).
//   game – the child plays. Goal: collect all `stars` and capture all enemies (except those in `keep`).
//          `maxMoves` turns it into a challenge.

export const PLANETS = [
  { id: 'pawn', piece: 'P', color: ['#7ee081', '#2f9e44'], part: 'arms', ready: true },
  { id: 'rook', piece: 'R', color: ['#ffb36b', '#e8590c'], part: 'wheels', ready: true },
  { id: 'bishop', piece: 'B', color: ['#c69cff', '#7048e8'], part: 'antenna', ready: true },
  { id: 'queen', piece: 'Q', color: ['#ff8fc8', '#d6336c'], part: 'jetpack', ready: true },
  { id: 'knight', piece: 'N', color: ['#7fd8ff', '#1c7ed6'], part: 'eyes', ready: true },
  { id: 'king', piece: 'K', color: ['#ffe066', '#f08c00'], part: 'crown', ready: true },
  { id: 'hunt', piece: null, icon: '🎯', color: ['#ff9f9f', '#e03131'], part: 'bowtie', ready: true },
  { id: 'bonus', piece: null, icon: '🎁', color: ['#a5f3e8', '#0ca678'], part: 'rocket', ready: true },
  { id: 'mate', piece: null, icon: '🏆', color: ['#ffd8a8', '#c92a2a'], part: 'medal', ready: true },
  // Chip the robot dog planets: each gives a piece of Bib's dog.
  { id: 'protect', piece: null, icon: '🛡️', color: ['#b2f2bb', '#2b8a3e'], part: 'dog_body', ready: true },
  { id: 'values', piece: null, icon: '🪙', color: ['#ffec99', '#e67700'], part: 'dog_head', ready: true },
  { id: 'opening', piece: null, icon: '🏁', color: ['#d0bfff', '#5f3dc4'], part: 'dog_legs', ready: true },
  { id: 'fork', piece: null, icon: '🍴', color: ['#99e9f2', '#0b7285'], part: 'dog_tail', ready: true },
  { id: 'passant', piece: null, icon: '👻', color: ['#eebefa', '#862e9c'], part: 'dog_ears', ready: true },
];

// Standard start position, then the listed moves (e.g. 'e2e4'); used for opening lessons.
const START = {
  a1: 'wR', b1: 'wN', c1: 'wB', d1: 'wQ', e1: 'wK', f1: 'wB', g1: 'wN', h1: 'wR',
  a8: 'bR', b8: 'bN', c8: 'bB', d8: 'bQ', e8: 'bK', f8: 'bB', g8: 'bN', h8: 'bR',
};
for (const f of 'abcdefgh') { START[`${f}2`] = 'wP'; START[`${f}7`] = 'bP'; }
function after(...moves) {
  const b = { ...START };
  for (const m of moves) { b[m.slice(2, 4)] = b[m.slice(0, 2)]; delete b[m.slice(0, 2)]; }
  return b;
}

export const LESSONS = {
  pawn: [
    { type: 'say', line: 'pawn_intro', position: { e2: 'wP' }, focus: 'e2' },
    { type: 'demo', line: 'pawn_move', position: { e3: 'wP' }, moves: [['e3', 'e4'], ['e4', 'e5'], ['e5', 'e6']] },
    { type: 'demo', line: 'pawn_double', position: { e2: 'wP' }, show: 'e2', moves: [['e2', 'e4']] },
    { type: 'game', line: 'pawn_game1', position: { d2: 'wP' }, stars: ['d4', 'd5', 'd6'] },
    { type: 'demo', line: 'pawn_capture', position: { d4: 'wP', e5: 'bP' }, show: 'd4', moves: [['d4', 'e5']] },
    { type: 'demo', line: 'pawn_block', position: { e4: 'wP', e5: 'bP', f5: 'bP' }, show: 'e4', moves: [['e4', 'f5']] },
    { type: 'game', line: 'pawn_game2', position: { c3: 'wP', d4: 'bP', e5: 'bP' } },
    { type: 'game', line: 'pawn_game3', position: { f3: 'wP', f4: 'bP', g4: 'bP' }, stars: ['g6'], keep: ['f4'] },
  ],
  rook: [
    { type: 'say', line: 'rook_intro', position: { d4: 'wR' }, focus: 'd4' },
    { type: 'demo', line: 'rook_move', position: { d4: 'wR' }, show: 'd4', moves: [['d4', 'd6'], ['d6', 'b6'], ['b6', 'b3']] },
    { type: 'demo', line: 'rook_far', position: { a1: 'wR' }, moves: [['a1', 'a8'], ['a8', 'h8']] },
    { type: 'game', line: 'rook_game1', position: { a1: 'wR' }, stars: ['a5', 'e5', 'e1'] },
    { type: 'demo', line: 'rook_block', position: { b2: 'wR', b6: 'bP', f2: 'bP' }, show: 'b2', moves: [['b2', 'b6']] },
    { type: 'game', line: 'rook_game2', position: { a1: 'wR', a6: 'bP', f6: 'bP', f2: 'bP' } },
    { type: 'game', line: 'rook_game3', position: { a1: 'wR' }, stars: ['h8'], maxMoves: 2 },
  ],
  bishop: [
    { type: 'say', line: 'bishop_intro', position: { d4: 'wB' }, focus: 'd4' },
    { type: 'demo', line: 'bishop_move', position: { d4: 'wB' }, show: 'd4', moves: [['d4', 'g7'], ['g7', 'e5'], ['e5', 'b2']] },
    { type: 'demo', line: 'bishop_color', position: { c1: 'wB' }, glow: 'dark', moves: [['c1', 'f4'], ['f4', 'd6'], ['d6', 'b8']] },
    { type: 'game', line: 'bishop_game1', position: { c1: 'wB' }, stars: ['e3', 'h6', 'f8'] },
    { type: 'demo', line: 'bishop_block', position: { c3: 'wB', e5: 'bP', a5: 'bP' }, show: 'c3', moves: [['c3', 'e5']] },
    { type: 'game', line: 'bishop_game2', position: { b2: 'wB', e5: 'bP', g3: 'bP', c7: 'bP' } },
    { type: 'game', line: 'bishop_game3', position: { a1: 'wB' }, stars: ['b8'], maxMoves: 2 },
  ],
  queen: [
    { type: 'say', line: 'queen_intro', position: { d1: 'wQ' }, focus: 'd1' },
    { type: 'demo', line: 'queen_move', position: { d4: 'wQ' }, show: 'd4', moves: [['d4', 'd7'], ['d7', 'g4'], ['g4', 'b4']] },
    { type: 'game', line: 'queen_game1', position: { d1: 'wQ' }, stars: ['d5', 'h5', 'e8', 'a4'] },
    { type: 'demo', line: 'queen_block', position: { d4: 'wQ', d6: 'bP', f6: 'bP', b4: 'bP' }, show: 'd4', moves: [['d4', 'f6']] },
    { type: 'game', line: 'queen_game2', position: { a1: 'wQ', a5: 'bP', d8: 'bP', h4: 'bP', e1: 'bP' } },
    { type: 'game', line: 'queen_game3', position: { a1: 'wQ' }, stars: ['c3', 'c8'], maxMoves: 2 },
  ],
  knight: [
    { type: 'say', line: 'knight_intro', position: { d4: 'wN' }, focus: 'd4' },
    { type: 'demo', line: 'knight_move', position: { d4: 'wN' }, show: 'd4', moves: [['d4', 'e6'], ['e6', 'g5'], ['g5', 'e4']] },
    {
      type: 'demo', line: 'knight_jump',
      position: { d4: 'wN', c3: 'wP', d3: 'wP', e3: 'wP', c4: 'wP', e4: 'wP', c5: 'wP', d5: 'wP', e5: 'wP' },
      show: 'd4', moves: [['d4', 'e6']],
    },
    { type: 'game', line: 'knight_game1', position: { b1: 'wN' }, stars: ['c3', 'd5', 'e7'] },
    { type: 'game', line: 'knight_game2', position: { g1: 'wN', f3: 'bP', d4: 'bP', c6: 'bP' } },
    { type: 'game', line: 'knight_game3', position: { a1: 'wN' }, stars: ['e3'], maxMoves: 2 },
  ],
  king: [
    { type: 'say', line: 'king_intro', position: { e1: 'wK' }, focus: 'e1' },
    { type: 'demo', line: 'king_move', position: { e4: 'wK' }, show: 'e4', moves: [['e4', 'e5'], ['e5', 'f6'], ['f6', 'f5']] },
    { type: 'game', line: 'king_game1', position: { e1: 'wK' }, stars: ['e3', 'g4', 'h2'] },
    { type: 'demo', line: 'king_danger', position: { e4: 'wK', h5: 'bR' }, show: 'e4', danger: true, moves: [['e4', 'd3']] },
    { type: 'game', line: 'king_game2', position: { e1: 'wK', b5: 'bB', a6: 'bR' }, stars: ['e4'], keep: ['b5', 'a6'], danger: true },
    { type: 'game', line: 'king_game3', position: { e1: 'wK', d3: 'bP', g3: 'bP' }, danger: true },
  ],
  // Robot hunt: several white robots, one move. Pick the robot that can capture the target.
  // Other bad robots are decoys: capturing them restarts the puzzle.
  hunt: [
    { type: 'say', line: 'hunt_intro', position: { a1: 'wR', c3: 'wN', a6: 'bQ' }, target: 'a6' },
    { type: 'demo', line: 'hunt_demo', position: { a1: 'wR', c3: 'wN', a6: 'bQ' }, target: 'a6', show: 'c3', moves: [['a1', 'a6']] },
    // 1. Rook (the knight can only take the decoy)
    { type: 'game', goal: 'target', line: 'hunt_queen', position: { a1: 'wR', c3: 'wN', a6: 'bQ', e4: 'bP' }, target: 'a6' },
    // 2. Knight jumps to the king
    { type: 'game', goal: 'target', line: 'hunt_king', position: { a1: 'wR', d4: 'wN', e6: 'bK', a7: 'bP' }, target: 'e6' },
    // 3. Bishop on the diagonal
    { type: 'game', goal: 'target', line: 'hunt_rook', position: { c1: 'wB', h1: 'wR', f4: 'bR', h5: 'bN' }, target: 'f4' },
    // 4. The queen is blocked, the knight jumps
    { type: 'game', goal: 'target', line: 'hunt_queen', position: { d1: 'wQ', f3: 'wN', d5: 'bP', e5: 'bQ' }, target: 'e5' },
    // 5. The little pawn captures diagonally
    { type: 'game', goal: 'target', line: 'hunt_king', position: { e4: 'wP', a1: 'wR', b1: 'wN', d5: 'bK', a5: 'bP' }, target: 'd5' },
    // 6. Rook blocked, knight jumps over
    { type: 'game', goal: 'target', line: 'hunt_queen', position: { a4: 'wR', c2: 'wN', c4: 'bP', d4: 'bQ' }, target: 'd4' },
    // 7. Long bishop diagonal (the rook is blocked)
    { type: 'game', goal: 'target', line: 'hunt_king', position: { a1: 'wB', h1: 'wR', d1: 'wN', h5: 'bP', h8: 'bK' }, target: 'h8' },
    // 8. Three robots: only the rook goes straight up
    { type: 'game', goal: 'target', line: 'hunt_rook', position: { b2: 'wB', e1: 'wR', g4: 'wN', f6: 'bN', e6: 'bR' }, target: 'e6' },
    // 9. The queen from far away
    { type: 'game', goal: 'target', line: 'hunt_king', position: { h2: 'wQ', c3: 'wN', a1: 'wR', a4: 'bB', c7: 'bK' }, target: 'c7' },
    // 10. Big team: pawn or knight can capture
    {
      type: 'game', goal: 'target', line: 'hunt_queen',
      position: { a2: 'wP', b2: 'wP', c2: 'wP', d2: 'wP', e2: 'wP', b1: 'wN', d1: 'wQ', e1: 'wK', f1: 'wB', h1: 'wR', c3: 'bQ' },
      target: 'c3',
    },
  ],
  // Surprise planet: promotion and castling.
  bonus: [
    { type: 'say', line: 'bonus_intro', position: { e6: 'wP', e1: 'wK', h1: 'wR' }, focus: 'e6' },
    { type: 'demo', line: 'promo_demo', position: { e6: 'wP' }, moves: [['e6', 'e7'], ['e7', 'e8']] },
    { type: 'game', line: 'promo_game', position: { c5: 'wP' }, stars: ['c8', 'h3', 'a3'] },
    { type: 'game', line: 'promo_game2', position: { b6: 'wP', a7: 'bP' }, stars: ['h1'] },
    { type: 'demo', line: 'castle_demo', position: { e1: 'wK', h1: 'wR', a1: 'wR' }, castling: true, show: 'e1', moves: [['e1', 'g1']] },
    { type: 'game', line: 'castle_game', position: { e1: 'wK', h1: 'wR', a1: 'wR' }, castling: true, goal: 'castle' },
  ],
  // Checkmate planet: check, then checkmate in one move.
  mate: [
    { type: 'say', line: 'check_intro', position: { e8: 'bK', a1: 'wR' }, focus: 'e8' },
    { type: 'demo', line: 'check_demo', position: { a1: 'wR', e8: 'bK' }, moves: [['a1', 'a8']] },
    { type: 'game', line: 'check_game1', position: { d1: 'wR', e8: 'bK' }, goal: 'check' },
    { type: 'game', line: 'check_game2', position: { e4: 'wN', e8: 'bK' }, goal: 'check' },
    { type: 'demo', line: 'mate_demo', position: { a1: 'wR', g8: 'bK', f7: 'bP', g7: 'bP', h7: 'bP', g1: 'wK' }, moves: [['a1', 'a8']] },
    { type: 'game', line: 'mate_game1', position: { b1: 'wR', h8: 'bK', g7: 'bP', h7: 'bP', g1: 'wK' }, goal: 'mate' },
    { type: 'game', line: 'mate_game2', position: { g6: 'wK', a7: 'wQ', h8: 'bK' }, goal: 'mate' },
  ],

  // 🛡️ Protect your robot: the red-pulsing robot is attacked; move it to safety, capture the attacker, or defend it.
  protect: [
    { type: 'say', line: 'protect_intro', position: { e4: 'wR', c6: 'bB' }, protect: 'e4' },
    { type: 'demo', line: 'protect_demo', position: { e4: 'wR', c6: 'bB' }, protect: 'e4', danger: true, moves: [['e4', 'e6']] },
    { type: 'game', goal: 'safe', line: 'protect_away', position: { e4: 'wR', c6: 'bB' }, protect: 'e4', danger: true },
    { type: 'game', goal: 'safe', line: 'protect_eat', position: { d4: 'wQ', e5: 'bP' }, protect: 'd4', danger: true },
    { type: 'game', goal: 'safe', line: 'protect_away', position: { c4: 'wB', b5: 'bP', a6: 'bB', e8: 'bR', f7: 'bN' }, protect: 'c4', danger: true },
    { type: 'game', goal: 'safe', line: 'protect_friend', position: { e4: 'wP', b1: 'wN', e8: 'bR' }, protect: 'e4' },
    { type: 'game', goal: 'safe', line: 'protect_choose', position: { d1: 'wQ', e3: 'bN', a4: 'bB', h5: 'bR' }, protect: 'd1', danger: true },
  ],

  // 🪙 Robot coins: piece values and good trades. `coins` shows each robot's value.
  values: [
    { type: 'say', line: 'value_intro', coins: true, position: { a4: 'wP', c4: 'wN', d4: 'wB', f4: 'wR', h4: 'wQ' } },
    { type: 'say', line: 'value_small', coins: true, position: { a4: 'wP', c4: 'wN', d4: 'wB' }, focus: 'a4' },
    { type: 'say', line: 'value_big', coins: true, position: { f4: 'wR', h4: 'wQ' }, focus: 'h4' },
    { type: 'say', line: 'value_king', coins: true, position: { e4: 'wK' }, focus: 'e4' },
    { type: 'game', goal: 'best', line: 'value_game', coins: true, position: { d4: 'wN', c6: 'bP', f5: 'bR' } },
    { type: 'game', goal: 'best', line: 'value_game', coins: true, position: { d1: 'wQ', d5: 'bN', a4: 'bP', g4: 'bR' } },
    { type: 'say', line: 'value_trade', coins: true, position: { d1: 'wQ', d6: 'bP', e7: 'bP' }, focus: 'd6' },
    { type: 'game', goal: 'best', line: 'value_trade_game', coins: true, position: { d1: 'wQ', d6: 'bP', e7: 'bP', h5: 'bN' } },
    { type: 'game', goal: 'best', line: 'value_trade_game', coins: true, position: { c1: 'wB', h1: 'wR', f4: 'bQ', g5: 'bP', h7: 'bR' } },
    { type: 'game', goal: 'best', line: 'value_trade_game', coins: true, position: { e4: 'wP', b1: 'wN', d5: 'bR', e6: 'bP', c3: 'bN' } },
  ],

  // 🏁 Golden opening rules: middle pawns, knights and bishops out, castle early.
  opening: [
    { type: 'say', line: 'open_intro', position: after() },
    { type: 'demo', line: 'open_center', position: after(), highlight: ['d4', 'e4', 'd5', 'e5'], moves: [['e2', 'e4']] },
    { type: 'game', goal: 'accept', line: 'open_center_game', position: after(), highlight: ['d4', 'e4', 'd5', 'e5'], accept: ['e2e4', 'e2e3', 'd2d4', 'd2d3'] },
    { type: 'demo', line: 'open_knights', position: after('e2e4', 'e7e5'), moves: [['g1', 'f3'], ['f1', 'c4']] },
    {
      type: 'game', goal: 'accept', line: 'open_knights_game', position: after('e2e4', 'e7e5'),
      accept: ['g1f3', 'b1c3', 'f1c4', 'f1b5', 'f1e2', 'f1d3', 'g1e2'],
    },
    { type: 'demo', line: 'open_castle', castling: true, position: after('e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5'), moves: [['e1', 'g1']] },
    {
      type: 'game', goal: 'accept', line: 'open_castle_game', castling: true,
      position: after('d2d4', 'd7d5', 'g1f3', 'g8f6', 'e2e3', 'e7e6', 'f1d3', 'f8d6'), accept: ['e1g1'],
    },
    {
      type: 'game', goal: 'accept', line: 'open_quiz', castling: true, position: after('e2e4', 'e7e5', 'g1f3', 'b8c6'),
      accept: ['f1c4', 'f1b5', 'f1e2', 'b1c3', 'd2d4', 'd2d3'],
    },
  ],

  // 🍴 Forks: one robot attacks two bad robots at once.
  fork: [
    { type: 'say', line: 'fork_intro', position: { d5: 'wN', e7: 'bK', c7: 'bQ' }, focus: 'd5' },
    { type: 'demo', line: 'fork_demo', position: { c3: 'wN', e7: 'bK', c7: 'bQ' }, moves: [['c3', 'd5'], ['e7', 'e6'], ['d5', 'c7']] },
    { type: 'game', goal: 'fork', line: 'fork_game', position: { e4: 'wN', b7: 'bR', f7: 'bQ' } },
    { type: 'game', goal: 'fork', line: 'fork_game', position: { b5: 'wN', a8: 'bR', e8: 'bK' } },
    { type: 'game', goal: 'fork', line: 'fork_queen', position: { d1: 'wQ', a5: 'bR', h5: 'bB' } },
    { type: 'game', goal: 'fork', line: 'fork_pawn', position: { e2: 'wP', d5: 'bN', f5: 'bB' } },
    { type: 'game', goal: 'fork', line: 'fork_game', position: { g4: 'wN', d7: 'bQ', h7: 'bR', e3: 'bP' } },
  ],

  // 👻 En passant: capture a pawn that just jumped two squares past yours. `last` shows that move.
  passant: [
    { type: 'say', line: 'passant_intro', position: { e5: 'wP', d7: 'bP' }, focus: 'e5' },
    { type: 'demo', line: 'passant_demo', position: { e5: 'wP', d7: 'bP' }, moves: [['d7', 'd5'], ['e5', 'd6', 'd5']] },
    { type: 'say', line: 'passant_rule', position: { e5: 'wP', d5: 'bP' }, last: ['d7', 'd5'] },
    { type: 'game', goal: 'target', line: 'passant_game', position: { e5: 'wP', d5: 'bP' }, last: ['d7', 'd5'], target: 'd5', ep: { to: 'd6', capture: 'd5' } },
    {
      type: 'game', goal: 'target', line: 'passant_choose', position: { c5: 'wP', b5: 'bP', e4: 'wP', d5: 'bN' },
      last: ['b7', 'b5'], target: 'b5', ep: { to: 'b6', capture: 'b5' },
    },
    {
      type: 'game', goal: 'target', line: 'passant_two', position: { f5: 'wP', h5: 'wP', g5: 'bP' },
      last: ['g7', 'g5'], target: 'g5', ep: { to: 'g6', capture: 'g5' },
    },
  ],
};

export function isUnlocked(planetIndex, progress) {
  if (progress.unlockAll) return true;
  if (planetIndex === 0) return true;
  const prev = PLANETS[planetIndex - 1];
  return !!progress.lessons[prev.id]?.done;
}
