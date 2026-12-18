const CACHE = 'r-gyi-ai-v22';
const ASSETS = [
  './', './index.html', './manifest.json', './icon-512.jpg',
  './assets/fonts/myanmar-yinmar.ttf',
  './assets/fonts/myanmar-waso.ttf',
  './assets/fonts/myanmar-chatu.ttf',
  './assets/fonts/myanmar-tagu.ttf',
  './assets/fonts/myanmar-sabae.ttf',
  './assets/fonts/myanmar-gantgaw.ttf',
  './assets/fonts/myanmar-square-light.ttf',
  './assets/fonts/myanmar-phiksel-smooth.ttf',
  './assets/fonts/zmh-jojar.ttf',
  './assets/fonts/zmh-phetsot.ttf',
  './assets/fonts/zmh-taungyi.ttf',
  './assets/sfx/whoosh.mp3',
  './assets/sfx/pop.mp3',
  './assets/sfx/click.mp3',
  './assets/sfx/ding.mp3'
];

self.addEventListener('install', (e) => {
  // Best-effort precache: one missing asset must not fail the install.
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.allSettled(ASSETS.map((a) => c.add(a))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
