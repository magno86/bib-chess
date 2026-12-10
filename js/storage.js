// All app data lives in one object saved in the browser's localStorage.
// Export/import moves that whole object between devices as a JSON file.

const KEY = 'bib.state';
const UNDO_KEY = 'bib.undo';
export const APP_ID = 'bib-scacchi';
export const DATA_VERSION = 1;

function defaults() {
  return {
    version: DATA_VERSION,
    settings: {
      lang: 'it',
      pieceStyle: 'robot', // 'robot' | 'classic'
      rate: 1,
      pitch: 1.4,
      sfx: true,
      showText: true,
      playerName: '', // the child's name, used by Bib
      gender: '', // 'm' | 'f' | '' — picks words like bravissimo/bravissima
      nameAsked: false, // the welcome screen asking the name was shown
      santaSeen: false, // Santa's Christmas message was played
    },
    progress: {
      // lessonId: { done: bool, stars: 0..3, plays: n }
      lessons: {},
      unlockAll: false,
    },
    garage: {
      color: '#4fc3f7',
      parts: [], // part ids collected
    },
    games: {
      levels: {}, // level: { wins, played }
      current: null, // { level, moves: [{ from, to }] } — the game in progress (level 'duo' = two players)
      duo: { white: 0, black: 0, draws: 0 }, // two-player results
    },
    meta: {
      createdAt: new Date().toISOString(),
      lastBackup: null,
    },
  };
}

// Fill in anything missing (older saves, partial imports) without losing data.
function merge(base, data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return base;
  const out = Array.isArray(base) ? [...base] : { ...base };
  for (const k of Object.keys(data)) {
    const b = base[k];
    const d = data[k];
    if (b && typeof b === 'object' && !Array.isArray(b) && d && typeof d === 'object' && !Array.isArray(d)) {
      out[k] = merge(b, d);
    } else if (d !== undefined) {
      out[k] = d;
    }
  }
  return out;
}

function readRaw(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function writeRaw(key, value) {
  try { localStorage.setItem(key, value); return true; } catch { return false; }
}
function removeRaw(key) {
  try { localStorage.removeItem(key); } catch { /* ignore */ }
}

let state = load();

function load() {
  const raw = readRaw(KEY);
  if (!raw) return defaults();
  try { return merge(defaults(), JSON.parse(raw)); } catch { return defaults(); }
}

export function getState() { return state; }

export function save() { writeRaw(KEY, JSON.stringify(state)); }

export function update(fn) { fn(state); save(); }

export function resetAll() {
  writeRaw(UNDO_KEY, JSON.stringify(state));
  state = defaults();
  save();
}

// ---------- Export / import ----------

export function buildExport() {
  return {
    app: APP_ID,
    dataVersion: DATA_VERSION,
    exportedAt: new Date().toISOString(),
    data: state,
  };
}

export function exportFileName() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `bib-backup-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}.json`;
}

export function markBackedUp() {
  update((s) => { s.meta.lastBackup = new Date().toISOString(); });
}

// Returns { ok: true, data } or { ok: false, reason }
export function parseImport(text) {
  let obj;
  try { obj = JSON.parse(text); } catch { return { ok: false, reason: 'json' }; }
  if (!obj || obj.app !== APP_ID || typeof obj.data !== 'object' || obj.data === null) {
    return { ok: false, reason: 'notBib' };
  }
  if (typeof obj.dataVersion === 'number' && obj.dataVersion > DATA_VERSION) {
    return { ok: false, reason: 'newer' };
  }
  const data = merge(defaults(), obj.data);
  // Basic sanity checks on shapes we rely on.
  if (typeof data.progress.lessons !== 'object' || !Array.isArray(data.garage.parts)) {
    return { ok: false, reason: 'notBib' };
  }
  return { ok: true, data, exportedAt: obj.exportedAt };
}

export function summarize(data) {
  const lessons = Object.values(data.progress.lessons || {});
  return {
    planets: lessons.filter((l) => l.done).length,
    stars: lessons.reduce((a, l) => a + (l.stars || 0), 0),
    parts: (data.garage.parts || []).length,
    wins: Object.values(data.games?.levels || {}).reduce((a, l) => a + (l.wins || 0), 0),
  };
}

export function applyImport(data) {
  writeRaw(UNDO_KEY, JSON.stringify(state)); // keep a copy so it can be undone once
  state = data;
  save();
}

export function hasUndo() { return !!readRaw(UNDO_KEY); }

export function undoImport() {
  const raw = readRaw(UNDO_KEY);
  if (!raw) return false;
  try {
    state = merge(defaults(), JSON.parse(raw));
    save();
    removeRaw(UNDO_KEY);
    return true;
  } catch { return false; }
}
