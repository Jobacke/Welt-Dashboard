const CACHE_NAME = 'welt-board-v1.3.1';
const ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './js/app.js',
  './manifest.webmanifest',
  './version.json',
  './apple-touch-icon.png',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/welt.svg',
  './icons/radar.png',
  './icons/radar.svg',
  './icons/jukebox-192.png',
  './icons/jukebox-512.png',
  './globus/',
  './globus/index.html',
  './globus/css/style.css',
  './globus/js/data.js',
  './globus/js/app.js',
  './globus/version.json',
  './globus/manifest.webmanifest',
  './jukebox/',
  './jukebox/index.html',
  './jukebox/css/style.css',
  './jukebox/js/data.js',
  './jukebox/js/app.js',
  './jukebox/version.json',
  './jukebox/manifest.webmanifest'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }))
  );
});
