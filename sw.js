/* Presenter's Companion — cache-first service worker.
   Caches the application shell only; note data never leaves localStorage. */
const CACHE = 'ble-companion-v3';
const FILES = ['./','index.html','config.js','script-content.js','manifest.webmanifest',
               'icon-192.png','icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks =>
    Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request, {ignoreSearch:true})
    .then(r => r || fetch(e.request)));
});
