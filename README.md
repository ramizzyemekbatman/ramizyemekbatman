# RAMİZ KÖFTE BATMAN

Profesyonel restoran dijital menü ve yönetim sistemi.

## Dosya Yapısı

- `index.html` — Müşteri ana sayfa (menü + kampanya + masa)
- `kategori.html` — Kategori bazlı ürün listesi
- `sepet.html` — Sepet ve sipariş
- `gecmis.html` — Geçmiş siparişler
- `admin.html` — Yönetim paneli
- `hakkimizda.html` — Hakkımızda
- `kvkk.html` — KVKK metni
- `firebase-config.js` — Firebase bağlantısı
- `bildirim.mp3` — Admin sesli bildirim
- `hero.jpeg`, favicon'lar — Görseller

## Kurulum

1. Firebase Console'da proje oluştur: `ramiz-yemek-batman`
2. Firestore + Storage aktif et
3. `firebase-config.js` içindeki config'i kendi projenle eşleştir
4. GitHub Pages veya herhangi bir statik sunucuda yayınla

## Firestore Koleksiyonları

- `urunler` — Ürünler (ad, aciklama, fiyat, kategoriId, foto, sira, aktif)
- `kategoriler` — Kategoriler (ad, sira)
- `kampanyalar` — Kampanyalar (baslik, aciklama, fiyat, urunler[], gorsel, yayinda)
- `siparisler` — Siparişler (masa, urunler[], toplam, durum, tarih)

## Firestore Güvenlik Kuralları
s
