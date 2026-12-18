/* Politique+ — service worker : l'app reste consultable hors connexion.
   Pages, scripts et données : réseau d'abord (toujours la dernière version, y compris live.js), cache en secours hors connexion.
   Images : cache d'abord.
   Les appels vers d'autres domaines (comptes, API, polices) ne sont jamais mis en cache ici. */
const CACHE = 'politiqueplus-v2';
const CORE = ['./', './data.js', './ux.js', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  const key = r.mode === 'navigate' ? './' : r; // « ./ » et non index.html : Vercel (cleanUrls) redirige /index.html vers /
  // Images : cache d'abord (elles changent rarement).
  if (/\.(png|jpe?g|webp|svg|ico)$/i.test(u.pathname)) {
    e.respondWith(caches.open(CACHE).then(c => c.match(r).then(hit => hit || fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; }))));
    return;
  }
  // Pages, scripts et données (dont live.js, régénéré chaque jour) : réseau d'abord, cache en secours hors connexion.
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(key, cp)); } return res; })
    .catch(() => caches.match(key).then(hit => hit || Response.error())));
});
