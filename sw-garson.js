const CACHE = "ramiz-garson-v3";
const SHELL = ["./garson.html", "./manifest-garson.json", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (!/garson\.html|manifest-garson|icon-/.test(url.pathname)) return;

  e.respondWith(
    fetch(req, { cache: "no-store" })
      .then(r => {
        const kopya = r.clone();
        caches.open(CACHE).then(c => c.put(req, kopya)).catch(() => {});
        return r;
      })
      .catch(() => caches.match(req))
  );
});
