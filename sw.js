/* Service worker de la copie hors ligne « Révisions IFAS ».
   Fichier généré par outils/publier.ps1 : ne pas le modifier à la main. */
const VERSION = '9bd86beab596';
const CACHE = 'ifas-' + VERSION;
const FICHIERS = ['./', 'anat.js', 'atlas-data.js', 'corps3d-data.json', 'corps3d-femme.json', 'corps3d.js', 'cours-liste.js', 'data.js', 'fiches-completes.js', 'fonts/atkinson-400-latin-ext.woff2', 'fonts/atkinson-400-latin.woff2', 'fonts/atkinson-700-latin-ext.woff2', 'fonts/atkinson-700-latin.woff2', 'fonts/atkinson.css', 'fonts/signika-latin-ext-wght-normal.woff2', 'fonts/signika-latin-wght-normal.woff2', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', 'img/pl_p1040.webp', 'img/pl_p1158_f.webp', 'img/pl_p1158_m.webp', 'img/pl_p1162-001.webp', 'img/pl_p1162.webp', 'img/pl_p184.webp', 'img/pl_p253.webp', 'img/pl_p484.webp', 'img/pl_p697.webp', 'img/pl_p791.webp', 'img/pl_p886.webp', 'img/pl_p990.webp', 'index.html', 'lexique.js', 'manifest.webmanifest', 'vendor/three/examples/jsm/controls/OrbitControls.js', 'vendor/three/examples/jsm/environments/RoomEnvironment.js', 'vendor/three/three.module.min.js'];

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
