const CACHE_NAME = "miau-shell-0.4.0-beta.1";
const ASSETS = ["./js/exchange.js?v=0.4.0-beta.1", "./js/ui/exchange-view.js?v=0.4.0-beta.1", "./js/learning/practice.js?v=0.4.0-beta.1", "./js/learning/motivation.js?v=0.4.0-beta.1", "./css/learning.css?v=0.4.0-beta.1", "./js/ui/learning-view.js?v=0.4.0-beta.1", "./js/learning/config.js?v=0.4.0-beta.1", "./js/learning/scheduler.js?v=0.4.0-beta.1", "./js/learning/history.js?v=0.4.0-beta.1", "./js/learning/session.js?v=0.4.0-beta.1", "./js/backup.js?v=0.4.0-beta.1", "./js/ui/backup-view.js?v=0.4.0-beta.1", "./js/cat.js?v=0.4.0-beta.1", "./js/cat-art.js?v=0.4.0-beta.1", "./js/cat-motion.js?v=0.4.0-beta.1", "./js/content/messages.js?v=0.4.0-beta.1", "./index.html", "./manifest.webmanifest", "./js/updates.js?v=0.4.0-beta.1", "./js/app.js?v=0.4.0-beta.1", "./js/cards.js?v=0.4.0-beta.1", "./js/subjects.js?v=0.4.0-beta.1", "./js/topics.js?v=0.4.0-beta.1", "./js/database.js?v=0.4.0-beta.1", "./js/card-numbers.js?v=0.4.0-beta.1", "./js/ui/elements.js?v=0.4.0-beta.1", "./js/ui/views.js?v=0.4.0-beta.1", "./js/ui/subjects-view.js?v=0.4.0-beta.1", "./js/ui/cards-view.js?v=0.4.0-beta.1", "./js/ui/navigation.js?v=0.4.0-beta.1", "./css/theme.css?v=0.4.0-beta.1", "./css/layout.css?v=0.4.0-beta.1", "./css/animations.css?v=0.4.0-beta.1", "./css/components.css?v=0.4.0-beta.1", "./assets/cat/cat.svg", "./assets/icons/icon-512.png", "./assets/icons/icon-192.png"];
// Erst nach vollständigem Download ist die neue Version installierbar.
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).catch(async error=>{await caches.delete(CACHE_NAME);throw error;}));
});
self.addEventListener('message',event=>{
  if(event.data?.type!=='ACTIVATE_UPDATE')return;
  event.waitUntil((async()=>{
    const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const own=clients.filter(client=>client.url.startsWith(self.registration.scope));
    if(own.some(client=>client.id!==event.source?.id)){event.source?.postMessage({type:'UPDATE_BLOCKED'});return;}
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  // Vorherigen Cache als Rückfall für noch laufende alte Module behalten.
  event.waitUntil((async()=>{
    const keys=(await caches.keys()).filter(key=>key.startsWith('miau-shell-')&&key!==CACHE_NAME);
    await Promise.all(keys.slice(0,-1).map(key=>caches.delete(key)));
  })());
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE_NAME);
    if(event.request.mode==='navigate')return (await cache.match('./index.html'))||fetch(event.request);
    return (await cache.match(event.request))||(await caches.match(event.request))||fetch(event.request);
  })());
});
