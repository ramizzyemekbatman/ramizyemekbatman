/* Ramiz Köfte — Yönetici uygulaması service worker
   Sadece yönetici dosyaları; müşteri sayfalarına karışmaz. */
const CACHE = "ramiz-admin-v10";
const VARLIKLAR = [
  "./admin.html",
  "./rapor.html",
  "./manifest-admin.json",
  "./icon-192.png",
  "./icon-512.png",
  "./firebase-config.js",
  "./tema.js",
  "./logo-beyaz.png"
];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(VARLIKLAR)).catch(() => null));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((adlar) => Promise.all(adlar.filter((a) => a !== CACHE).map((a) => caches.delete(a))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (url.origin !== location.origin) return;

  const ilgili = /admin\.html|rapor\.html|manifest-admin\.json|icon-(192|512)\.png|firebase-config\.js|tema\.js/.test(url.pathname);
  if (!ilgili) return;

  // Ağ önceliği + HTTP önbelleğini atla → her zaman güncel sürüm
  e.respondWith(
    fetch(e.request, { cache: "no-store" })
      .then((res) => {
        const kopya = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, kopya)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("./admin.html")))
  );
});
