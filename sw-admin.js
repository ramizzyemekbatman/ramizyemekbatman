/* Ramiz Köfte — Yönetici uygulaması service worker
   Sadece admin.html kapsamında çalışır, müşteri sayfaları etkilenmez. */
const CACHE = "ramiz-admin-v1";
const VARLIKLAR = [
  "./admin.html",
  "./manifest-admin.json",
  "./icon-192.png",
  "./icon-512.png",
  "./firebase-config.js"
];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(VARLIKLAR)).catch(() => null)
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((adlar) =>
      Promise.all(adlar.filter((a) => a !== CACHE).map((a) => caches.delete(a)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (url.origin !== location.origin) return;

  // Müşteri sayfalarına KARIŞMA — sadece yönetici varlıkları
  const ilgili = /admin\.html|manifest-admin\.json|icon-(192|512)\.png|firebase-config\.js/.test(url.pathname);
  if (!ilgili) return;

  // Ağ önceliği: panel her zaman güncel kalsın
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const kopya = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, kopya)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("./admin.html")))
  );
});
