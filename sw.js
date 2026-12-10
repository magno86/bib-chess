// Service worker: makes the app work offline.
// Bump VERSION whenever files change so phones pick up the new version.
const VERSION = 'bib-v15';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon.svg',
  'css/style.css',
  'js/app.js',
  'js/bib.js',
  'js/board.js',
  'js/chess.js',
  'js/engine.js',
  'js/play.js',
  'js/garage.js',
  'js/i18n.js',
  'js/lesson.js',
  'js/lessons.js',
  'js/parent.js',
  'js/pieces.js',
  'js/robot.js',
  'js/santa.js',
  'js/sfx.js',
  'js/speech.js',
  'js/storage.js',
  'js/ui.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Network first (so updates arrive), cache as fallback (so it works offline).
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  // 'no-cache' = always ask the server if the file changed (avoids stale browser-cached files).
  const req = e.request.mode === 'navigate' ? new Request(e.request.url) : e.request;
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })),
  );
});
