/* ============================================================
   RAMİZ KÖFTE — MASA SEÇİMİ  (koyu + altın tema)
   Site açılınca masa seçimi ekranı çıkar; seçim yapılmadan
   içerik görünmez. Seçim localStorage'da "masa" anahtarında
   { salon, no } olarak saklanır (sepet.html bunu okuyor).

   Kullanım: <body> etiketinden hemen sonra
     <script src="masa.js"></script>
   ============================================================ */
(function () {
  'use strict';

  var STORAGE_KEY = 'masa';

  /* ==== AYARLAR — salon ve masa sayıları ==== */
  var SALONLAR = [
    { ad: 'Salon', adet: 12 },
    { ad: 'Teras', adet: 8  }
  ];
  /* ========================================= */

  var seciliSalon = SALONLAR[0].ad;

  function masaOku() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var v = JSON.parse(raw);
      if (!v || !v.no) return null;
      return v;
    } catch (e) { return null; }
  }

  function masaYaz(m) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(m)); } catch (e) {}
  }

  function masaEtiket(m) {
    if (!m) return '';
    return 'Masa ' + m.no + (m.salon ? ' · ' + m.salon : '');
  }

  window.ramizMasa = {
    get: masaOku,
    etiket: function () { return masaEtiket(masaOku()); },
    sec: function () { ac(masaOku() !== null); },
    temizle: function () { try { localStorage.removeItem(STORAGE_KEY); } catch (e) {} }
  };

  var overlay = null;

  var CSS = ''
    + '#ramizMasaOverlay{position:fixed;inset:0;z-index:100000;background:#0a0a0a;'
    + 'display:flex;align-items:center;justify-content:center;padding:24px 18px;overflow:auto;'
    + 'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;}'
    + '#ramizMasaOverlay .rm-card{width:100%;max-width:400px;margin:auto;text-align:center;}'
    + '#ramizMasaOverlay .rm-logo{width:74px;height:74px;border-radius:50%;object-fit:cover;'
    + 'border:1px solid #c9a227;margin-bottom:16px;}'
    + '#ramizMasaOverlay .rm-eyebrow{font-size:10px;font-weight:700;letter-spacing:.28em;'
    + 'text-transform:uppercase;color:#c9a227;margin-bottom:8px;}'
    + '#ramizMasaOverlay .rm-title{font-size:27px;font-weight:700;letter-spacing:.06em;'
    + 'color:#f5f5f5;line-height:1.2;text-transform:uppercase;}'
    + '#ramizMasaOverlay .rm-line{width:40px;height:2px;background:#c9a227;margin:16px auto 18px;}'
    + '#ramizMasaOverlay .rm-sub{font-size:13.5px;line-height:1.6;color:#999;}'
    + '#ramizMasaOverlay .rm-salons{display:flex;gap:8px;justify-content:center;margin:22px 0 18px;flex-wrap:wrap;}'
    + '#ramizMasaOverlay .rm-salon{padding:10px 26px;border-radius:20px;border:1px solid #222;'
    + 'background:#1a1a1a;color:#f5f5f5;font:inherit;font-size:13px;font-weight:600;'
    + 'letter-spacing:.05em;cursor:pointer;transition:all .2s ease;}'
    + '#ramizMasaOverlay .rm-salon:hover{border-color:#c9a227;}'
    + '#ramizMasaOverlay .rm-salon.active{background:#c9a227;color:#000;border-color:#c9a227;}'
    + '#ramizMasaOverlay .rm-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;'
    + 'max-width:340px;margin:0 auto;}'
    + '#ramizMasaOverlay .rm-masa{aspect-ratio:1/1;border-radius:12px;border:1px solid #222;'
    + 'background:#1a1a1a;color:#f5f5f5;font:inherit;font-weight:700;font-size:19px;'
    + 'cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;'
    + 'transition:all .18s ease;}'
    + '#ramizMasaOverlay .rm-masa small{font-size:8px;font-weight:600;letter-spacing:.14em;'
    + 'text-transform:uppercase;opacity:.45;}'
    + '#ramizMasaOverlay .rm-masa:hover{border-color:#c9a227;transform:translateY(-2px);}'
    + '#ramizMasaOverlay .rm-masa.secili{background:#c9a227;color:#000;border-color:#c9a227;'
    + 'transform:scale(1.05);}'
    + '#ramizMasaOverlay .rm-note{margin-top:20px;font-size:10px;letter-spacing:.14em;'
    + 'text-transform:uppercase;color:#666;}'
    + '#ramizMasaOverlay .rm-close{margin-top:14px;background:none;border:none;color:#999;'
    + 'font:inherit;font-size:12px;text-decoration:underline;cursor:pointer;}'
    + '#ramizMasaOverlay.rm-fade{opacity:0;transition:opacity .28s ease;pointer-events:none;}'
    + '.rm-badge{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:20px;'
    + 'border:1px solid #333;background:#1a1a1a;color:#f5f5f5;font:inherit;font-size:12px;'
    + 'font-weight:600;cursor:pointer;white-space:nowrap;transition:all .2s ease;margin-top:8px;}'
    + '.rm-badge:hover{border-color:#c9a227;color:#c9a227;}'
    + '@media(max-width:600px){'
    + '  #ramizMasaOverlay .rm-title{font-size:22px;}'
    + '  #ramizMasaOverlay .rm-grid{gap:7px;max-width:300px;}'
    + '  #ramizMasaOverlay .rm-masa{font-size:16px;border-radius:10px;}'
    + '}';

  function stilEkle() {
    if (document.getElementById('ramizMasaStyle')) return;
    var s = document.createElement('style');
    s.id = 'ramizMasaStyle';
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function gridHTML() {
    var salon = SALONLAR[0];
    for (var i = 0; i < SALONLAR.length; i++) {
      if (SALONLAR[i].ad === seciliSalon) salon = SALONLAR[i];
    }
    var html = '';
    for (var n = 1; n <= salon.adet; n++) {
      html += '<button type="button" class="rm-masa" data-no="' + n + '">' +
              n + '<small>Masa</small></button>';
    }
    return html;
  }

  function ac(mevcutSecimVar) {
    if (overlay) return;
    stilEkle();

    var kayitli = masaOku();
    if (kayitli && kayitli.salon) seciliSalon = kayitli.salon;

    overlay = document.createElement('div');    overlay.id = 'ramizMasaOverlay';
    overlay.innerHTML =
      '<div class="rm-card">' +
        '<img src="favicon-source.png" alt="Ramiz Köfte" class="rm-logo" onerror="this.style.display=\'none\'">' +
        '<div class="rm-eyebrow">Ramiz Köfte · Batman</div>' +
        '<div class="rm-title">Masanızı Seçin</div>' +
        '<div class="rm-line"></div>' +
        '<div class="rm-sub">Siparişinizin doğru masaya gelmesi için<br>lütfen oturduğunuz masayı seçin.</div>' +
        '<div class="rm-salons">' +
          SALONLAR.map(function (s) {
            return '<button type="button" class="rm-salon' +
                   (s.ad === seciliSalon ? ' active' : '') +
                   '" data-salon="' + s.ad + '">' + s.ad + '</button>';
          }).join('') +
        '</div>' +
        '<div class="rm-grid">' + gridHTML() + '</div>' +
        '<div class="rm-note">Seçim bu cihazda saklanır</div>' +
        (mevcutSecimVar ? '<button type="button" class="rm-close">Vazgeç</button>' : '') +
      '</div>';

    (document.body || document.documentElement).appendChild(overlay);
    document.body.style.overflow = 'hidden';

    overlay.addEventListener('click', function (e) {
      var salonBtn = e.target.closest('.rm-salon');
      if (salonBtn) {
        seciliSalon = salonBtn.getAttribute('data-salon');
        overlay.querySelectorAll('.rm-salon').forEach(function (b) {
          b.classList.toggle('active', b === salonBtn);
        });
        overlay.querySelector('.rm-grid').innerHTML = gridHTML();
        return;
      }

      var masaBtn = e.target.closest('.rm-masa');
      if (masaBtn) {
        var m = { salon: seciliSalon, no: parseInt(masaBtn.getAttribute('data-no'), 10) };
        masaYaz(m);
        try { sessionStorage.setItem('masa_oturum', '1'); } catch (err) {}
        try { document.dispatchEvent(new CustomEvent('ramiz:masa', { detail: m })); } catch (err) {}
        masaBtn.classList.add('secili');
        setTimeout(function () { kapat(); badgeGuncelle(); }, 220);
        return;
      }

      if (e.target.closest('.rm-close')) kapat();
    });
  }

  function kapat() {
    if (!overlay) return;
    var el = overlay;
    overlay = null;
    el.classList.add('rm-fade');
    document.body.style.overflow = '';
    setTimeout(function () {
      if (el && el.parentNode) el.parentNode.removeChild(el);
    }, 300);
  }

  function badgeGuncelle() {
    var slot = document.getElementById('masaBadgeSlot');
    if (!slot) return;
    var m = masaOku();
    if (!m) { slot.innerHTML = ''; return; }
    slot.innerHTML = '<button type="button" class="rm-badge" title="Masayı değiştir">📍 ' +
                     masaEtiket(m) + '</button>';
    slot.querySelector('.rm-badge').addEventListener('click', function () { ac(true); });
  }

  /* Her yeni ziyarette masa sorulur (aynı oturumda tekrar sorulmaz) */
  function buOturumdaSecildi() {
    try { return sessionStorage.getItem('masa_oturum') === '1'; } catch (e) { return false; }
  }

  stilEkle();
  if (window.MASA_HER_ZAMAN || !masaOku() || !buOturumdaSecildi()) ac(false);

  document.addEventListener('DOMContentLoaded', badgeGuncelle);

  window.addEventListener('storage', function (e) {
    if (e.key === STORAGE_KEY) badgeGuncelle();
  });
})();
