const CACHE = "ramiz-takip-v1";
const SHELL = ["./takip.html", "./manifest-takip.json", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (!/takip\.html|manifest-takip|icon-/.test(url.pathname)) return;
  e.respondWith(
    fetch(req, { cache: "no-store" })
      .then(r => { const k = r.clone(); caches.open(CACHE).then(c => c.put(req, k)).catch(() => {}); return r; })
      .catch(() => caches.match(req))
  );
});
