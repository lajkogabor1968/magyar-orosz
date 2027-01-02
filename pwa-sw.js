"use strict";

const SCOPE = new URL(self.registration.scope);
// CacheStorage is shared by the origin, not isolated by service-worker scope.
const PREFIX = "tanmuhely-pwa-offline-" + encodeURIComponent(SCOPE.href) + "-";
const CACHE = PREFIX + "v3";
const OFFLINE = new URL("pwa-offline.html", SCOPE).href;
// Add only intentionally public pages. Unknown routes, account, checkout,
// API and paid pages must keep their normal network behavior.
const PUBLIC_PATHS = new Set(["", "index.html", "szintfelmero.html", "napi-magyar.html"]
  .map(path => new URL(path, SCOPE).pathname));

self.addEventListener("install", event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.add(new Request(OFFLINE, {
    cache: "reload", credentials: "omit", redirect: "error", mode: "same-origin"
  }));
  await self.skipWaiting();
})()));

self.addEventListener("activate", event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE)
    .map(key => caches.delete(key)));
  await self.clients.claim();
})()));

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || request.mode !== "navigate" ||
      request.headers.has("authorization")) return;
  const url = new URL(request.url);
  if (url.origin !== SCOPE.origin || !PUBLIC_PATHS.has(url.pathname)) return;
  // Do not handle auth callbacks, checkout links or arbitrary parameters.
  if (url.search) {
    const params = [...url.searchParams];
    if (url.pathname !== new URL("napi-magyar.html", SCOPE).pathname ||
        params.length !== 1 || params[0][0] !== "level" ||
        !["A1", "A2", "B1", "B2"].includes(params[0][1])) return;
  }
  event.respondWith((async () => {
    try {
      return await fetch(request, { cache: "no-store" });
    } catch {
      const cache = await caches.open(CACHE);
      return (await cache.match(OFFLINE)) || Response.error();
    }
  })());
});
