const CACHE_NAME = 'miau-shell-0.2.2.1';
const ASSETS = ['./','./index.html','./manifest.webmanifest','./css/theme.css','./css/layout.css','./css/components.css','./css/animations.css','./js/app.js','./js/database.js','./js/subjects.js','./js/topics.js','./js/cards.js','./js/ui/cards-view.js','./js/ui/elements.js','./js/ui/subjects-view.js','./js/ui/navigation.js','./js/ui/views.js','./assets/cat/cat.svg','./assets/icons/icon-192.png','./assets/icons/icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});
// Nur eigene App-Caches entfernen, niemals Lerndaten oder fremde Caches.
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('miau-shell-') && key !== CACHE_NAME).map(key => caches.delete(key)))));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.open(CACHE_NAME).then(async cache => {
    if (event.request.mode === 'navigate') return (await cache.match('./index.html')) || fetch(event.request);
    return (await cache.match(event.request)) || fetch(event.request);
  }));
});
