/* ============================================================
   RAMİZ KÖFTE — TEMA (yönetici kontrollü, tüm müşterilere yansır)
   Firestore: ayarlar/tema -> { mod: "karanlik" | "aydinlik" }
   ============================================================ */
import { db, doc, getDoc } from "./firebase-config.js";

const AYDINLIK_CSS = `
  body.aydinlik { background: #f5f2ed !important; color: #14110d !important; }

  body.aydinlik .menu-header { background: #ffffff !important; border-bottom-color: #e0dcd3 !important; }
  body.aydinlik .menu-header h1 { color: #14110d !important; }
  body.aydinlik .menu-header h1 span { color: #8b6f47 !important; }
  body.aydinlik .menu-header a { color: #8b6f47 !important; }
  body.aydinlik .menu-header .masa-bilgi { color: #6b6660 !important; }

  body.aydinlik .kategori-nav button { background: #ffffff !important; color: #14110d !important; border-color: #e0dcd3 !important; }
  body.aydinlik .kategori-nav button.aktif { background: #c9a227 !important; color: #000 !important; border-color: #c9a227 !important; }

  body.aydinlik .urun-karti { background: #ffffff !important; border-color: #e0dcd3 !important; }
  body.aydinlik .urun-gorsel-alan { background: #efece6 !important; }
  body.aydinlik .urun-ad { color: #14110d !important; }
  body.aydinlik .urun-aciklama { color: #6b6660 !important; }
  body.aydinlik .urun-fiyat { color: #8b6f47 !important; }
  body.aydinlik .bos-mesaj { color: #6b6660 !important; }

  body.aydinlik .sepet-bar { background: #ffffff !important; border-top-color: #e0dcd3 !important; color: #14110d !important; }
  body.aydinlik .sepet-bar strong { color: #8b6f47 !important; }
  body.aydinlik .sepet-item { background: #ffffff !important; border-color: #e0dcd3 !important; }
  body.aydinlik .sepet-item strong { color: #14110d !important; }
  body.aydinlik .sepet-item .alt { color: #6b6660 !important; }
  body.aydinlik .sepet-fiyat { color: #8b6f47 !important; }
  body.aydinlik .adet-kontrol button { background: #efece6 !important; color: #14110d !important; }
  body.aydinlik .sepet-ozet { background: #ffffff !important; border-top-color: #e0dcd3 !important; color: #14110d !important; }
  body.aydinlik .sepet-ozet strong { color: #8b6f47 !important; }

  body.aydinlik textarea, body.aydinlik input[type="text"], body.aydinlik input[type="number"] {
    background: #ffffff !important; color: #14110d !important; border-color: #e0dcd3 !important;
  }

  body.aydinlik .tesekkur-icerik { background: #ffffff !important; border-color: #c9a227 !important; }
  body.aydinlik .tesekkur-icerik h2 { color: #8b6f47 !important; }
  body.aydinlik .tesekkur-icerik p { color: #4a463f !important; }
  body.aydinlik .tesekkur-icerik button { color: #6b6660 !important; }

  body.aydinlik #siparis-durum-bilgi { background: #ffffff !important; border-color: #e0dcd3 !important; color: #14110d !important; }

  /* MASA SEÇİM EKRANI */
  body.aydinlik #ramizMasaOverlay { background: #f5f2ed !important; }
  body.aydinlik #ramizMasaOverlay .rm-title { color: #14110d !important; }
  body.aydinlik #ramizMasaOverlay .rm-eyebrow { color: #8b6f47 !important; }
  body.aydinlik #ramizMasaOverlay .rm-sub { color: #4a463f !important; }
  body.aydinlik #ramizMasaOverlay .rm-note { color: #8a8579 !important; }
  body.aydinlik #ramizMasaOverlay .rm-salon { background: #ffffff !important; color: #14110d !important; border-color: #c9c4b8 !important; }
  body.aydinlik #ramizMasaOverlay .rm-salon.active { background: #c9a227 !important; color: #000 !important; border-color: #c9a227 !important; }
  body.aydinlik #ramizMasaOverlay .rm-masa { background: #ffffff !important; color: #14110d !important; border-color: #c9c4b8 !important; }
  body.aydinlik #ramizMasaOverlay .rm-masa.secili { background: #c9a227 !important; color: #000 !important; border-color: #c9a227 !important; }

  /* PUAN SAYFASI */
  body.aydinlik .wrap .kart { background: #ffffff !important; border-color: #e0dcd3 !important; }
  body.aydinlik .wrap .ad { color: #14110d !important; }
  body.aydinlik .wrap .yer, body.aydinlik .wrap .aciklama, body.aydinlik .wrap .satir .t { color: #6b6660 !important; }
  body.aydinlik .wrap .gecmis { border-top-color: #e0dcd3 !important; }
  body.aydinlik .wrap .satir { border-bottom-color: #efece6 !important; }
  body.aydinlik .wrap .puan { color: #8b6f47 !important; }
  body.aydinlik #kod { background: #ffffff !important; color: #14110d !important; border-color: #e0dcd3 !important; }
  body.aydinlik .menu-header { background: #ffffff !important; }

  /* YÖNETİCİ DÖNÜŞ ÇUBUĞU */
  body.aydinlik #adminGeriBar { background: #c9a227 !important; color: #000 !important; }
`;

function stilEkle() {
  if (document.getElementById("temaAydinlikStyle")) return;
  const s = document.createElement("style");
  s.id = "temaAydinlikStyle";
  s.textContent = AYDINLIK_CSS;
  document.head.appendChild(s);
}

function uygula(mod) {
  if (mod === "aydinlik") {
    stilEkle();
    document.body.classList.add("aydinlik");
  } else {
    document.body.classList.remove("aydinlik");
  }
}

(async function baslat() {
  let mod = "karanlik";
  try {
    const snap = await getDoc(doc(db, "ayarlar", "tema"));
    if (snap.exists() && snap.data().mod) mod = snap.data().mod;
  } catch (e) { /* varsayılan karanlık */ }

  if (document.body) uygula(mod);
  else document.addEventListener("DOMContentLoaded", () => uygula(mod));

  // canlı takip: yönetici değiştirirse anında uygula
  try {
    const { onSnapshot } = await import("./firebase-config.js");
    onSnapshot(doc(db, "ayarlar", "tema"), (s) => {
      if (s.exists() && s.data().mod) uygula(s.data().mod);
    });
  } catch (e) {}
})();
