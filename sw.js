// CutForWA Service Worker: Offline-Betrieb und Empfang von Bildern über das Android-Teilen-Menü
const CACHE_NAME = 'cutforwa-v2';
const SHARE_CACHE = 'cutforwa-shared';

const APP_FILES = [
  './',
  './index.html',
  './manifest.json',
  './favicon.png',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-192.png',
  './icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  // Alte App-Caches aufräumen, den Teilen-Cache behalten
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME && k !== SHARE_CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Bild kommt über das Teilen-Menü (POST an index.html)
  if (event.request.method === 'POST' && url.pathname.endsWith('index.html')) {
    event.respondWith((async () => {
      try {
        const form = await event.request.formData();
        const file = form.get('image');
        if (file) {
          const cache = await caches.open(SHARE_CACHE);
          await cache.put('shared-image', new Response(file, {
            headers: { 'Content-Type': file.type || 'image/jpeg', 'X-Name': encodeURIComponent(file.name || 'bild') }
          }));
        }
      } catch (err) {
        console.error('Teilen fehlgeschlagen:', err);
      }
      return Response.redirect('./index.html?shared=1', 303);
    })());
    return;
  }

  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;

  // Erst Netzwerk (immer aktuell), bei Fehler aus dem Cache (offline)
  event.respondWith((async () => {
    try {
      const res = await fetch(event.request);
      if (res.ok) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(event.request, res.clone());
      }
      return res;
    } catch (err) {
      const cached = await caches.match(event.request, { ignoreSearch: true });
      if (cached) return cached;
      if (event.request.mode === 'navigate') return caches.match('./index.html');
      throw err;
    }
  })());
});
