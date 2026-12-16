var SW_V='2026-12-18T0850';
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){
  e.waitUntil((async function(){
    try{ var ks=await caches.keys(); await Promise.all(ks.map(function(k){return caches.delete(k);})); }catch(err){}
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  var url=new URL(e.request.url);
  var isPage=e.request.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('index.html')||url.pathname.endsWith('version.json');
  if(isPage){
    e.respondWith(fetch(e.request,{cache:'no-store'}).catch(function(){return fetch(e.request).catch(function(){return new Response('',{status:503,statusText:'offline'});});}));
    return;
  }
  e.respondWith(fetch(e.request).catch(function(){return new Response('',{status:503,statusText:'offline'});}));
});
