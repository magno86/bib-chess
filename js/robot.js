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
