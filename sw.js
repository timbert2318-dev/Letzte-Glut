// Offline-Speicher: Das Spiel funktioniert nach dem ersten Öffnen auch ohne Internet.
const CACHE = 'letzte-glut-v2';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// Erst aus dem Netz laden (damit Updates ankommen), ohne Netz aus dem Speicher
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Die Spieldatei immer frisch vom Server holen (am Browser-Zwischenspeicher vorbei), damit Updates sofort ankommen
  const fresh = e.request.mode === 'navigate' || /index\.html$|\/$/.test(new URL(e.request.url).pathname);
  e.respondWith(fetch(e.request, fresh ? { cache: 'no-store' } : undefined).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then(m => m || caches.match('./index.html'))));
});
