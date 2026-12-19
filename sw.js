var SW_V='2026-12-19T2540';
var CACHE='astot-'+SW_V;
var PRECACHE=['./','index.html','app-1.css','theme.css','bg/gate-desk.webp','version.json','manifest.json'];
self.addEventListener('install',function(e){
  e.waitUntil((async function(){
    try{var c=await caches.open(CACHE);await c.addAll(PRECACHE);}catch(err){}
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',function(e){
  e.waitUntil((async function(){
    try{var ks=await caches.keys();await Promise.all(ks.map(function(k){return (k!==CACHE&&k.indexOf('astot-')===0)?caches.delete(k):null;}));}catch(err){}
    await self.clients.claim();
  })());
});
function sameOrigin(url){try{return new URL(url).origin===self.location.origin;}catch(e){return false;}}
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  if(!sameOrigin(req.url))return;
  var url=new URL(req.url);
  var isDoc=req.mode==='navigate';
  if(isDoc){
    e.respondWith((async function(){
      try{
        var fresh=await fetch(req,{cache:'no-store'});
        var c=await caches.open(CACHE);c.put('index.html',fresh.clone()).catch(function(){});
        return fresh;
      }catch(err){
        var c2=await caches.open(CACHE);
        var hit=await c2.match('index.html')||await c2.match('./');
        return hit||new Response('<h1 dir="rtl">مفيش نت دلوقتي</h1>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
      }
    })());
    return;
  }
  e.respondWith((async function(){
    var c=await caches.open(CACHE);
    var hit=await c.match(req,{ignoreSearch:true});
    if(hit){
      fetch(req).then(function(r){if(r&&r.ok)c.put(req,r.clone()).catch(function(){});}).catch(function(){});
      return hit;
    }
    try{
      var res=await fetch(req);
      if(res&&res.ok&&(res.type==='basic'))c.put(req,res.clone()).catch(function(){});
      return res;
    }catch(err){
      return new Response('',{status:503,statusText:'offline'});
    }
  })());
});
