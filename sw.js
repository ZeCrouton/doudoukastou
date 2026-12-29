// Doudou Kastou : jeu disponible hors ligne une fois installé.
// Réseau d'abord (toujours la dernière version), copie locale si pas de réseau ou trop lent.
const CACHE = 'doudou-kastou';
const FICHIERS = ['./', 'manifest.webmanifest', 'icone-jaune-192.png', 'icone-jaune-512.png', 'icone-jaune-180.png', 'icone-jaune-ronde-512.png'];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)));
});
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const cle = e.request.mode === 'navigate' ? './' : e.request;
  const reseau = fetch(u.href, { cache: 'no-cache' }).then(async (r) => {
    if (r.ok) { const copie = r.clone(); await (await caches.open(CACHE)).put(cle, copie); }
    return r;
  });
  e.waitUntil(reseau.catch(() => {}));
  e.respondWith((async () => {
    const local = await caches.match(cle, { ignoreSearch: true });
    if (!local) return reseau;
    const lent = new Promise((ok) => setTimeout(() => ok(local), 4000));
    return Promise.race([reseau.catch(() => local), lent]);
  })());
});
