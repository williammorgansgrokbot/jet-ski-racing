/* Jet Ski Racing service worker.
 * Bump CACHE (and this file) on every live push so installed copies update. */
const CACHE = 'jet-ski-racing-v3';
const PRECACHE = [
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      // cache: 'reload' skips the browser HTTP cache so a new version never precaches a stale page
      .then((cache) => cache.addAll(PRECACHE.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const old = keys.filter((key) => key !== CACHE);
    await Promise.all(old.map((key) => caches.delete(key)));
    await self.clients.claim();
    // This was an update (an older cache existed): reload open copies so they run the new version now,
    // instead of the previously cached page until the next launch.
    if (old.some((key) => key.indexOf('jet-ski-racing-') === 0)) {
      const wins = await self.clients.matchAll({ type: 'window' });
      wins.forEach((client) => { try { client.navigate(client.url); } catch (e) { /* next launch picks it up */ } });
    }
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // Only this site's own files; the online lobby (PeerJS server, WebSocket) and anything cross-origin go straight to the network.
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/sw.js')) return;

  if (request.mode === 'navigate') {
    event.respondWith(handleNavigate(event, request));
    return;
  }

  event.respondWith(cacheFirst(event, request));
});

async function handleNavigate(event, request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match('./index.html');
  const networkPromise = fetch(request)
    .then((response) => {
      if (response && response.ok) {
        cache.put('./index.html', response.clone());
      }
      return response;
    })
    .catch(() => undefined);
  event.waitUntil(networkPromise);
  if (cached) return cached;
  const network = await networkPromise;
  if (network) return network;
  return new Response('Offline', { status: 503, statusText: 'Offline' });
}

async function cacheFirst(event, request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  const networkPromise = fetch(request)
    .then((response) => {
      if (response && response.ok) {
        cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => undefined);
  event.waitUntil(networkPromise);
  if (cached) return cached;
  const network = await networkPromise;
  if (network) return network;
  return Response.error();
}
