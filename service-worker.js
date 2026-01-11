/* O Som das Estrelas - Service Worker (v5) */
const CACHE_NAME = "som-das-estrelas-v5";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./FUNDO.png",
  "./ERRADO.png",
  "./CERTO.png",
  "./ESTRELA%20CEU.png",
  "./ESTRELA%20MAR.png",
  "./REPETIR.png",
  "./TOCAR%20AUDIO.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_ASSETS);
    self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => k !== CACHE_NAME ? caches.delete(k) : null));
    self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  event.respondWith((async () => {
    const cached = await caches.match(event.request, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const fresh = await fetch(event.request);
      if (event.request.method === "GET" && fresh && fresh.ok && new URL(event.request.url).origin === self.location.origin) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(event.request, fresh.clone());
      }
      return fresh;
    } catch (e) {
      return (await caches.match("./index.html")) || Response.error();
    }
  })());
});
