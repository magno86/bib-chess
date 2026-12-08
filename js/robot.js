// The child's own robot, built from parts won on each planet.
// Missing parts are drawn as dashed outlines so he can see what is still to find.

const PART_SVG = {
  jetpack: `<g class="part" data-part="jetpack">
      <rect x="40" y="132" width="22" height="58" rx="10" class="pf2"/>
      <rect x="138" y="132" width="22" height="58" rx="10" class="pf2"/>
      <path d="M44 192 L51 214 L58 192 Z M142 192 L149 214 L156 192 Z" class="flame"/>
    </g>`,
  wheels: `<g class="part" data-part="wheels">
      <circle cx="74" cy="226" r="20" class="pf2"/><circle cx="74" cy="226" r="7" class="pf3"/>
      <circle cx="126" cy="226" r="20" class="pf2"/><circle cx="126" cy="226" r="7" class="pf3"/>
    </g>`,
  arms: `<g class="part" data-part="arms">
      <rect x="22" y="140" width="38" height="14" rx="7" class="pf2"/>
      <path d="M22 132 a12 12 0 1 0 0 30" class="claw"/>
      <rect x="140" y="140" width="38" height="14" rx="7" class="pf2"/>
      <path d="M178 132 a12 12 0 1 1 0 30" class="claw"/>
    </g>`,
  antenna: `<g class="part" data-part="antenna">
      <line x1="76" y1="42" x2="64" y2="14" class="wire"/><circle cx="62" cy="11" r="8" class="pf3"/>
      <line x1="124" y1="42" x2="136" y2="14" class="wire"/><circle cx="138" cy="11" r="8" class="pf3"/>
    </g>`,
  crown: `<g class="part" data-part="crown">
      <path d="M72 44 L66 18 L84 32 L100 12 L116 32 L134 18 L128 44 Z" class="gold"/>
    </g>`,
  eyes: `<g class="part" data-part="eyes">
      <circle cx="82" cy="78" r="15" class="eye-big"/><circle cx="118" cy="78" r="15" class="eye-big"/>
      <circle cx="87" cy="73" r="5" fill="#fff"/><circle cx="123" cy="73" r="5" fill="#fff"/>
    </g>`,
  rocket: `<g class="part" data-part="rocket">
      <path d="M92 214 L100 240 L108 214 Z" class="flame"/>
      <rect x="88" y="204" width="24" height="12" rx="4" class="pf3"/>
    </g>`,
  medal: `<g class="part" data-part="medal">
      <path d="M92 164 L88 176 M108 164 L112 176" class="wire"/>
      <circle cx="100" cy="186" r="13" class="gold"/>
      <path d="M100 177 l2.8 5.7 6.2 .9 -4.5 4.4 1.1 6.2 -5.6 -2.9 -5.6 2.9 1.1 -6.2 -4.5 -4.4 6.2 -.9 z" fill="#fff"/>
    </g>`,
};

PART_SVG.bowtie = `<g class="part" data-part="bowtie">
      <path d="M100 126 L82 117 L82 135 Z M100 126 L118 117 L118 135 Z" class="bow"/>
      <circle cx="100" cy="126" r="5" class="bow"/>
    </g>`;

const ORDER = ['jetpack', 'wheels', 'arms', 'antenna', 'crown', 'eyes', 'bowtie', 'rocket', 'medal'];

// ---------- Chip, Bib's robot dog (built from parts won on the dog planets) ----------
export const DOG_PARTS = ['dog_body', 'dog_head', 'dog_legs', 'dog_tail', 'dog_ears'];

const DOG_SVG = {
  dog_legs: `<g class="part" data-part="dog_legs">
      <rect x="62" y="98" width="15" height="34" rx="6" class="pf2"/><rect x="84" y="98" width="15" height="34" rx="6" class="pf2"/>
      <rect x="122" y="98" width="15" height="34" rx="6" class="pf2"/><rect x="144" y="98" width="15" height="34" rx="6" class="pf2"/>
      <ellipse cx="70" cy="134" rx="11" ry="6" class="pf3"/><ellipse cx="92" cy="134" rx="11" ry="6" class="pf3"/>
      <ellipse cx="130" cy="134" rx="11" ry="6" class="pf3"/><ellipse cx="152" cy="134" rx="11" ry="6" class="pf3"/>
    </g>`,
  dog_tail: `<g class="part dog-tail" data-part="dog_tail">
      <path d="M56 72 Q34 62 32 38" class="wire" fill="none" stroke-width="7"/>
      <circle cx="32" cy="34" r="8" class="pf3"/>
    </g>`,
  dog_body: `<g class="part" data-part="dog_body">
      <rect x="50" y="56" width="114" height="50" rx="22" class="body"/>
      <rect x="74" y="70" width="40" height="14" rx="5" fill="#10183a"/>
      <circle cx="84" cy="77" r="3.5" fill="#7ee081"/><circle cx="94" cy="77" r="3.5" fill="#ffd23f"/><circle cx="104" cy="77" r="3.5" fill="#ff5a7a"/>
    </g>`,
  dog_head: `<g class="part" data-part="dog_head">
      <rect x="138" y="44" width="16" height="16" class="pf2"/>
      <rect x="128" y="14" width="62" height="50" rx="16" class="body"/>
      <rect x="136" y="23" width="44" height="26" rx="9" fill="#10183a"/>
      <circle cx="149" cy="36" r="5" fill="#5ff3ff"/><circle cx="167" cy="36" r="5" fill="#5ff3ff"/>
      <ellipse cx="188" cy="50" rx="7" ry="5" fill="#1d1b4a"/>
      <path d="M150 56 Q158 61 166 56" stroke="#1d1b4a" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>`,
  dog_ears: `<g class="part" data-part="dog_ears">
      <path d="M134 18 L126 0 L148 12 Z" class="pf2"/><path d="M170 12 L190 0 L184 22 Z" class="pf2"/>
      <rect x="120" y="60" width="38" height="9" rx="4" class="bow"/>
      <circle cx="139" cy="75" r="6" class="gold"/>
    </g>`,
};

export function dogSVG(garage, { highlight = null } = {}) {
  const have = new Set(garage.parts);
  const order = ['dog_legs', 'dog_tail', 'dog_body', 'dog_head', 'dog_ears']; // back to front
  const parts = order.map((p) => {
    const cls = `${have.has(p) ? 'got' : 'missing'} ${p === highlight ? 'highlight' : ''}`;
    return DOG_SVG[p].replace('class="part', `class="part ${cls}`);
  }).join('');
  const done = DOG_PARTS.every((p) => have.has(p));
  return `<svg class="kid-robot dog-svg ${done ? 'complete' : ''}" viewBox="0 0 200 145" xmlns="http://www.w3.org/2000/svg" style="--rc:#b9c7d9">${parts}</svg>`;
}

export function robotSVG(garage, { highlight = null } = {}) {
  const have = new Set(garage.parts);
  const parts = ORDER.map((p) => {
    const cls = `${have.has(p) ? 'got' : 'missing'} ${p === highlight ? 'highlight' : ''}`;
    return PART_SVG[p].replace('class="part"', `class="part ${cls}"`);
  });
  const behind = parts[0]; // jetpack goes behind the body
  const front = parts.slice(1).join('');
  return `
<svg class="kid-robot" viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg" style="--rc:${garage.color}">
  ${behind}
  <rect x="86" y="108" width="28" height="18" class="pf2"/>
  <rect x="56" y="122" width="88" height="86" rx="18" class="body"/>
  <rect x="78" y="140" width="44" height="18" rx="6" fill="#10183a"/>
  <circle cx="88" cy="149" r="4" fill="#7ee081"/><circle cx="100" cy="149" r="4" fill="#ffd23f"/><circle cx="112" cy="149" r="4" fill="#ff5a7a"/>
  <rect x="50" y="40" width="100" height="72" rx="22" class="body"/>
  <rect x="62" y="52" width="76" height="50" rx="14" fill="#10183a"/>
  <circle cx="82" cy="78" r="6" fill="#5ff3ff"/><circle cx="118" cy="78" r="6" fill="#5ff3ff"/>
  <rect x="90" y="92" width="20" height="4" rx="2" fill="#5ff3ff"/>
  ${front}
</svg>`;
}
