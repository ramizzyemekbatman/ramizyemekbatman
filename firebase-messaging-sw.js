/* Ramiz Köfte — Firebase Cloud Messaging arka plan servisi */
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDv5jWpxAdeZ-MLWnOgJ-TkFbDQP4hn9Qs",
  authDomain: "ramiz-yemek-batman.firebaseapp.com",
  projectId: "ramiz-yemek-batman",
  storageBucket: "ramiz-yemek-batman.firebasestorage.app",
  messagingSenderId: "215907061397",
  appId: "1:215907061397:web:6d68fea3fecf55712ad59c"
});

const messaging = firebase.messaging();

/* Arka planda gelen bildirim */
messaging.onBackgroundMessage(function (payload) {
  const baslik = (payload.notification && payload.notification.title) || "RAMİZ KÖFTE";
  const govde = (payload.notification && payload.notification.body) || "Sofranız nasıldı? Bize 10 saniyenizi ayırır mısınız?";

  self.registration.showNotification(baslik, {
    body: govde,
    icon: "./icon-192.png",
    badge: "./icon-192.png",
    vibrate: [200, 100, 200],
    data: { url: "./puanlarim.html" }
  });
});

/* Bildirime tıklanınca ilgili sayfa açılır */
self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  const hedef = (event.notification.data && event.notification.data.url) || "./index.html";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (liste) {
      for (const c of liste) {
        if (c.url.includes("ramizzyemekbatman") && "focus" in c) return c.focus();
      }
      return clients.openWindow(hedef);
    })
  );
});
