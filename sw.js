// Offline support: the game loads from the network when it can (so updates arrive straight away)
// and falls back to the last copy saved on the device when there's no connection.
const VERSION = 'dev'; // replaced with a timestamp by tools/build.js
const CACHE = `imanstars-${VERSION}`;
const AUDIO_CACHE = 'imanstars-audio-v1';
const ASSETS = [
  './',
  'index.html',
  'tv.html',
  'manifest.webmanifest',
  'css/style.css',
  'css/evening.css',
  'css/buzz.css',
  'css/tv.css',
  'js/art.js',
  'js/learning.js',
  'js/resume.js',
  'js/qr.js',
  'js/cast.js',
  'js/tv.js',
  'css/fonts/baloo-2.woff2',
  'css/fonts/tajawal-400.woff2',
  'css/fonts/tajawal-500.woff2',
  'css/fonts/tajawal-700.woff2',
  'css/fonts/tajawal-800.woff2',
  'icons/friend-0.svg',
  'icons/friend-1.svg',
  'icons/friend-2.svg',
  'icons/friend-3.svg',
  'icons/friend-4.svg',
  'icons/friend-5.svg',
  'icons/horizon.svg',
  'icons/lantern.svg',
  'icons/star.svg',
  'icons/starlight.svg',
  'icons/title.svg',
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
  'js/approvals.js',
  'js/publisher.js',
  'js/i18n.js',
  'js/sound.js',
  'js/narrator.js',
  'js/storage.js',
  'js/badges.js',
  'js/fx.js',
  'js/game.js',
  'js/views.js',
  'js/actions.js',
  'audio/index.json',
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
    await Promise.all(keys.filter((k) => k !== CACHE && k !== AUDIO_CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function audioCacheFirst(request) {
  const cache = await caches.open(AUDIO_CACHE);
  const cached = await cache.match(request, { ignoreSearch: true });
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch {
    return Response.error();
  }
}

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
    if (request.mode === 'navigate') {
      const path = new URL(request.url).pathname;
      const fallback = (path === '/tv' || path === '/tv.html') ? 'tv.html' : 'index.html';
      return (await cache.match(fallback)) || Response.error();
    }
    return Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== location.origin || url.pathname.includes('/api/')) return;
  if (url.pathname.includes('/audio/') && url.pathname.endsWith('.mp3')) {
    event.respondWith(audioCacheFirst(request));
    return;
  }
  event.respondWith(networkFirst(request));
});
