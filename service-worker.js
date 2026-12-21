const CACHE_NAME = "miau-shell-0.2.2.6";
const ASSETS = ["./js/backup.js?v=0.2.2.6", "./js/ui/backup-view.js?v=0.2.2.6", "./js/cat.js?v=0.2.2.6", "./js/cat-art.js?v=0.2.2.6", "./js/cat-motion.js?v=0.2.2.6", "./js/content/messages.js?v=0.2.2.6", "./index.html", "./manifest.webmanifest", "./js/updates.js?v=0.2.2.6", "./js/app.js?v=0.2.2.6", "./js/cards.js?v=0.2.2.6", "./js/subjects.js?v=0.2.2.6", "./js/topics.js?v=0.2.2.6", "./js/database.js?v=0.2.2.6", "./js/card-numbers.js?v=0.2.2.6", "./js/ui/elements.js?v=0.2.2.6", "./js/ui/views.js?v=0.2.2.6", "./js/ui/subjects-view.js?v=0.2.2.6", "./js/ui/cards-view.js?v=0.2.2.6", "./js/ui/navigation.js?v=0.2.2.6", "./css/theme.css?v=0.2.2.6", "./css/layout.css?v=0.2.2.6", "./css/animations.css?v=0.2.2.6", "./css/components.css?v=0.2.2.6", "./assets/cat/cat.svg", "./assets/icons/icon-512.png", "./assets/icons/icon-192.png"];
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
