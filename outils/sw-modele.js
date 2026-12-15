/* Service worker de la copie hors ligne « Révisions IFAS ».
   Fichier généré par outils/publier.ps1 : ne pas le modifier à la main. */
const VERSION = '__VERSION__';
const CACHE = 'ifas-' + VERSION;
const FICHIERS = __FICHIERS__;

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // cache: 'reload' pour ne pas reprendre une vieille copie gardée par le navigateur
    await c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('ifas-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    if (r.mode === 'navigate') {
      const page = await c.match('index.html');
      if (page) return page;
    }
    const hit = await c.match(r, { ignoreSearch: true });
    if (hit) return hit;
    try { return await fetch(r); }
    catch (err) { return new Response('Hors ligne : fichier non disponible.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }
  })());
});
