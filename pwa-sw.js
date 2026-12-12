"use strict";
const CACHE="tanmuhely-pwa-offline-v1";
const OFFLINE=new URL("pwa-offline.html",self.registration.scope).href;
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.add(OFFLINE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("tanmuhely-pwa-offline-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const req=event.request;
 if(req.method!=="GET"||req.mode!=="navigate"||!req.url.startsWith(self.registration.scope))return;
 const url=new URL(req.url);
 if(/billing|paddle|checkout|payment/i.test(url.pathname)||url.searchParams.has("_ptxn"))return;
 event.respondWith(fetch(req).catch(()=>caches.match(OFFLINE).then(response=>response||Response.error())));
});
