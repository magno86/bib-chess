// Chess piece drawings in two styles: 'classic' and 'robot'.
// Robot pieces keep the classic silhouette so the child still recognises real chess pieces.
// Codes: color 'w' | 'b', type 'P' R N B Q K. Example: 'wP' = white pawn.

const BASE = (fill, stroke) =>
  `<rect x="22" y="80" width="56" height="12" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

function classic(type, c) {
  const fill = c === 'w' ? '#ffffff' : '#3a3a46';
  const stroke = c === 'w' ? '#22242e' : '#0d0d12';
  const line = c === 'w' ? '#22242e' : '#e8e8f0';
  const s = `fill="${fill}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"`;
  switch (type) {
    case 'P':
      return `${BASE(fill, stroke)}
        <path d="M36 80 Q40 60 44 52 L56 52 Q60 60 64 80 Z" ${s}/>
        <ellipse cx="50" cy="52" rx="13" ry="4.5" ${s}/>
        <circle cx="50" cy="35" r="13" ${s}/>`;
    case 'R':
      return `${BASE(fill, stroke)}
        <path d="M30 80 L34 42 L66 42 L70 80 Z" ${s}/>
        <path d="M27 42 V20 h10 v8 h8 v-8 h10 v8 h8 v-8 h10 V42 Z" ${s}/>
        <line x1="33" y1="50" x2="67" y2="50" stroke="${line}" stroke-width="2"/>`;
    case 'B':
      return `${BASE(fill, stroke)}
        <path d="M36 80 Q42 62 44 56 L56 56 Q58 62 64 80 Z" ${s}/>
        <ellipse cx="50" cy="56" rx="14" ry="4.5" ${s}/>
        <path d="M50 18 C37 30 35 44 40 54 L60 54 C65 44 63 30 50 18 Z" ${s}/>
        <circle cx="50" cy="14" r="4.5" ${s}/>
        <line x1="56" y1="28" x2="46" y2="42" stroke="${line}" stroke-width="3" stroke-linecap="round"/>`;
    case 'N':
      return `${BASE(fill, stroke)}
        <path d="M30 80 C30 64 38 56 45 49 C38 52 31 54 26 48 C23 42 32 33 39 27 L41 15 L48 23 C63 23 74 40 70 80 Z" ${s}/>
        <circle cx="46" cy="33" r="3" fill="${line}"/>
        <path d="M56 30 C62 40 64 55 62 72" fill="none" stroke="${line}" stroke-width="2"/>`;
    case 'Q':
      return `${BASE(fill, stroke)}
        <path d="M34 80 Q42 60 42 48 L58 48 Q58 60 66 80 Z" ${s}/>
        <path d="M30 48 L25 24 L38 38 L44 18 L50 36 L56 18 L62 38 L75 24 L70 48 Z" ${s}/>
        <circle cx="25" cy="22" r="4" ${s}/><circle cx="44" cy="16" r="4" ${s}/>
        <circle cx="56" cy="16" r="4" ${s}/><circle cx="75" cy="22" r="4" ${s}/>`;
    case 'K':
      return `${BASE(fill, stroke)}
        <path d="M34 80 Q42 60 42 48 L58 48 Q58 60 66 80 Z" ${s}/>
        <path d="M31 48 Q28 32 38 30 Q50 35 62 30 Q72 32 69 48 Z" ${s}/>
        <rect x="46.5" y="7" width="7" height="22" rx="1.5" ${s}/>
        <rect x="40" y="12.5" width="20" height="7" rx="1.5" ${s}/>`;
  }
  return '';
}

function robot(type, c) {
  const fill = c === 'w' ? '#e3f1ff' : '#4b4c63';
  const shade = c === 'w' ? '#a9cdf5' : '#2e2f40';
  const stroke = c === 'w' ? '#24427a' : '#12121c';
  const eye = c === 'w' ? '#29b6f6' : '#ff4d4d';
  const visor = '#111a33';
  const s = `fill="${fill}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"`;
  const sh = `fill="${shade}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"`;
  const eyes = (y, gap = 9, r = 3.6) =>
    `<circle class="pc-eye" cx="${50 - gap}" cy="${y}" r="${r}" fill="${eye}"/><circle class="pc-eye" cx="${50 + gap}" cy="${y}" r="${r}" fill="${eye}"/>`;
  const bolts = (y) =>
    `<circle cx="40" cy="${y}" r="2" fill="${stroke}"/><circle cx="60" cy="${y}" r="2" fill="${stroke}"/>`;
  switch (type) {
    case 'P':
      return `${BASE(shade, stroke)}
        <path d="M34 80 Q38 62 42 56 L58 56 Q62 62 66 80 Z" ${s}/>${bolts(70)}
        <line x1="50" y1="20" x2="50" y2="9" stroke="${stroke}" stroke-width="3"/>
        <circle cx="50" cy="8" r="4" fill="${eye}" stroke="${stroke}" stroke-width="2"/>
        <rect x="33" y="20" width="34" height="34" rx="10" ${s}/>
        <rect x="38" y="28" width="24" height="15" rx="6" fill="${visor}"/>${eyes(35.5, 6, 3.2)}`;
    case 'R':
      return `${BASE(shade, stroke)}
        <path d="M30 80 L33 40 L67 40 L70 80 Z" ${s}/>
        <path d="M27 42 V20 h10 v8 h8 v-8 h10 v8 h8 v-8 h10 V42 Z" ${sh}/>
        <rect x="36" y="48" width="28" height="13" rx="6" fill="${visor}"/>${eyes(54.5, 7, 3.4)}
        <rect x="42" y="66" width="16" height="4" rx="2" fill="${stroke}"/>${bolts(74)}`;
    case 'B':
      return `${BASE(shade, stroke)}
        <path d="M36 80 Q42 64 44 58 L56 58 Q58 64 64 80 Z" ${s}/>${bolts(72)}
        <path d="M50 16 C36 28 34 44 38 56 L62 56 C66 44 64 28 50 16 Z" ${s}/>
        <circle cx="50" cy="13" r="4.5" fill="${eye}" stroke="${stroke}" stroke-width="2"/>
        <rect x="39" y="36" width="22" height="10" rx="5" fill="${visor}"/>
        <rect class="pc-eye" x="42" y="39" width="16" height="4" rx="2" fill="${eye}"/>
        <line x1="44" y1="26" x2="56" y2="26" stroke="${stroke}" stroke-width="2"/>`;
    case 'N':
      return `${BASE(shade, stroke)}
        <path d="M30 80 C30 64 38 56 45 49 L27 50 C22 44 30 33 38 27 L40 15 L48 22 C63 22 74 40 70 80 Z" ${s}/>
        <line x1="40" y1="15" x2="36" y2="6" stroke="${stroke}" stroke-width="3"/>
        <circle cx="35" cy="5" r="3.5" fill="${eye}" stroke="${stroke}" stroke-width="2"/>
        <rect x="38" y="28" width="16" height="10" rx="5" fill="${visor}"/>
        <circle class="pc-eye" cx="46" cy="33" r="3.4" fill="${eye}"/>
        <line x1="29" y1="45" x2="37" y2="45" stroke="${stroke}" stroke-width="2"/>
        <path d="M58 28 v40 M64 38 v32" stroke="${shade}" stroke-width="4" stroke-linecap="round"/>`;
    case 'Q':
      return `${BASE(shade, stroke)}
        <path d="M34 80 Q42 64 42 54 L58 54 Q58 64 66 80 Z" ${s}/>${bolts(72)}
        <rect x="33" y="30" width="34" height="26" rx="10" ${s}/>
        <rect x="38" y="36" width="24" height="13" rx="6" fill="${visor}"/>${eyes(42.5, 6, 3.2)}
        <path d="M34 30 L28 12 M44 30 L42 8 M56 30 L58 8 M66 30 L72 12" stroke="${stroke}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="28" cy="11" r="3.5" fill="${eye}"/><circle cx="42" cy="7" r="3.5" fill="${eye}"/>
        <circle cx="58" cy="7" r="3.5" fill="${eye}"/><circle cx="72" cy="11" r="3.5" fill="${eye}"/>`;
    case 'K':
      return `${BASE(shade, stroke)}
        <path d="M34 80 Q42 64 42 56 L58 56 Q58 64 66 80 Z" ${s}/>${bolts(72)}
        <rect x="31" y="28" width="38" height="30" rx="8" ${s}/>
        <rect x="37" y="35" width="26" height="14" rx="6" fill="${visor}"/>${eyes(42, 7, 3.4)}
        <rect x="46.5" y="6" width="7" height="22" rx="1.5" ${sh}/>
        <rect x="40" y="11" width="20" height="7" rx="1.5" ${sh}/>`;
  }
  return '';
}

export function pieceSVG(code, style = 'robot') {
  const c = code[0];
  const type = code[1];
  const body = style === 'classic' ? classic(type, c) : robot(type, c);
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

export const PIECE_TYPES = ['P', 'R', 'B', 'N', 'Q', 'K'];
