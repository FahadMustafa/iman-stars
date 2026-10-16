// Offline support: the game loads from the network when it can (so updates arrive straight away)
// and falls back to the last copy saved on the device when there's no connection.
const VERSION = 'dev'; // replaced with a timestamp by tools/build.js
const CACHE = `imanstars-${VERSION}`;
const FONTS = 'imanstars-fonts';
const ASSETS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/style.css',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-180.png',
  'js/questions.js',
  'js/questions-extra-1.js',
  'js/questions-extra-2.js',
  'js/questions-extra-3.js',
  'js/questions-more-1a.js',
  'js/questions-more-1b.js',
  'js/questions-more-2a.js',
  'js/questions-more-2b.js',
  'js/questions-more-3a.js',
  'js/questions-more-3b.js',
  'js/i18n.js',
  'js/sound.js',
  'js/storage.js',
  'js/badges.js',
  'js/fx.js',
  'js/game.js',
  'js/views.js',
  'js/actions.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // One missing file shouldn't stop the rest from being saved.
    await Promise.all(ASSETS.map((url) => cache.add(new Request(url, { cache: 'reload' })).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE && k !== FONTS).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('slow')), 4000));
    const response = await Promise.race([fetch(request), timeout]);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch {
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    if (request.mode === 'navigate') return (await cache.match('index.html')) || Response.error();
    return Response.error();
  }
}

async function fontCache(request) {
  const cache = await caches.open(FONTS);
  const cached = await cache.match(request);
  const fresh = fetch(request).then((res) => {
    cache.put(request, res.clone());
    return res;
  }).catch(() => cached);
  return cached || fresh;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(fontCache(request));
    return;
  }
  if (url.origin !== location.origin || url.pathname.includes('/api/')) return;
  event.respondWith(networkFirst(request));
});
