// Ağ öncelikli: her zaman en güncel sürüm. İnternet yoksa EN SON başarılı indirilen kopya gösterilir.
const CACHE_NAME = 'nbp-v3';

self.addEventListener('install', event => { self.skipWaiting(); });

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(req, { cache: 'no-store' }).then(res => {
      if (res && res.ok) { const kopya = res.clone(); caches.open(CACHE_NAME).then(c => c.put(req, kopya)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('/oso-gym/index.html')))
  );
});
