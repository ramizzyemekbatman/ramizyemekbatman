// ===========================================================
// FIREBASE BAĞLANTI DOSYASI
// Ramiz Köfte Batman — Mevcut Sistem + Yeni Özellikler
// ===========================================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore, collection, doc, getDoc, getDocs, setDoc, addDoc,
  updateDoc, deleteDoc, query, where, orderBy, onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import {
  getStorage, ref, uploadString, deleteObject, getDownloadURL
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";
import {
  getAuth, signInWithEmailAndPassword, sendPasswordResetEmail, signOut, onAuthStateChanged,
  setPersistence, browserSessionPersistence, browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import {
  initializeAppCheck, ReCaptchaV3Provider
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app-check.js";

const firebaseConfig = {
  apiKey: "AIzaSyDv5jWpxAdeZ-MLWnOgJ-TkFbDQP4hn9Qs",
  authDomain: "ramiz-yemek-batman.firebaseapp.com",
  projectId: "ramiz-yemek-batman",
  storageBucket: "ramiz-yemek-batman.firebasestorage.app",
  messagingSenderId: "215907061397",
  appId: "1:215907061397:web:6d68fea3fecf55712ad59c"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);

/* ===== APP CHECK (kotayı kötüye kullanıma kapatır) ===== */
/* ŞİMDİLİK KAPALI: reCAPTCHA anahtarı doğrulanmadan tüm istekleri engelliyordu.
   Firebase Console'da App Check düzgün kaydedilince APP_CHECK_AKTIF = true yap. */
const APP_CHECK_SITE_KEY = "6LdGo0EuAAAAAMgMkttrfXEdi3LHmopzsJHYDdU";
const APP_CHECK_AKTIF = false;

if (APP_CHECK_AKTIF) {
  try {
    initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(APP_CHECK_SITE_KEY),
      isTokenAutoRefreshEnabled: true
    });
  } catch (e) {
    console.warn("App Check kurulamadı:", e && e.message);
  }
}

// ===== MEVCUT KOLEKSİYONLAR (korundu) =====
const COLLECTIONS = {
  MENU: 'menu_items',
  ORDERS: 'orders',
  USERS: 'users',
  DISCOUNTS: 'discounts',
  SETTINGS: 'settings',
  // YENİ EKLENENLER:
  KAMPANYALAR: 'kampanyalar',
  MASALAR: 'masalar'
};

const DEFAULT_ADMIN_PASSWORD = 'ramiz2026';

// ===========================================================
// STORAGE — FOTOĞRAF YÜKLEME (mevcut, korundu)
// ===========================================================
// Fotoğrafı tarayıcıda küçültüp data URL olarak döndürür (Storage gerekmez)
function gorselKucult(dataUrl, maxKenar = 1000, kalite = 0.82) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      try {
        let w = img.width, h = img.height;
        const oran = Math.min(1, maxKenar / Math.max(w, h));
        w = Math.max(1, Math.round(w * oran));
        h = Math.max(1, Math.round(h * oran));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', kalite));
      } catch (err) { reject(err); }
    };
    img.onerror = () => reject(new Error('Görsel açılamadı'));
    img.src = dataUrl;
  });
}

async function uploadImage(dataUrl, path = 'menu') {
  try {
    // Zaten küçükse olduğu gibi bırak
    const kucultulmus = await gorselKucult(dataUrl);
    return { url: kucultulmus, path: null };
  } catch (e) {
    console.error('Fotoğraf işlenemedi:', e);
    return null;
  }
}

async function deleteImage(path) {
  // Data URL kullanıldığı için silinecek dosya yok
  return true;
}

// ===========================================================
// MENÜ (mevcut, korundu)
// ===========================================================
async function getMenuItems() {
  try {
    const snapshot = await getDocs(collection(db, COLLECTIONS.MENU));
    const items = [];
    snapshot.forEach(d => items.push({ id: d.id, ...d.data() }));
    return items;
  } catch (e) {
    console.error('Menü alınamadı:', e);
    return [];
  }
}

async function addMenuItem(item) {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.MENU), {
      ...item,
      createdAt: Date.now()
    });
    return docRef.id;
  } catch (e) {
    console.error('Ürün eklenemedi:', e);
    return null;
  }
}

async function updateMenuItem(id, updates) {
  try {
    await updateDoc(doc(db, COLLECTIONS.MENU, id), {
      ...updates,
      updatedAt: Date.now()
    });
    return true;
  } catch (e) {
    console.error('Ürün güncellenemedi:', e);
    return false;
  }
}

async function deleteMenuItem(id) {
  try {
    await deleteDoc(doc(db, COLLECTIONS.MENU, id));
    return true;
  } catch (e) {
    console.error('Ürün silinemedi:', e);
    return false;
  }
}

// ===========================================================
// SİPARİŞLER (mevcut, korundu)
// ===========================================================
async function getOrders() {
  try {
    const snapshot = await getDocs(collection(db, COLLECTIONS.ORDERS));
    const orders = [];
    snapshot.forEach(d => orders.push({ id: d.id, ...d.data() }));
    return orders;
  } catch (e) {
    console.error('Siparişler alınamadı:', e);
    return [];
  }
}

async function addOrder(order) {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.ORDERS), {
      ...order,
      createdAt: Date.now()
    });
    return docRef.id;
  } catch (e) {
    console.error('Sipariş eklenemedi:', e);
    return null;
  }
}

async function updateOrder(id, updates) {
  try {
    await updateDoc(doc(db, COLLECTIONS.ORDERS, id), {
      ...updates,
      updatedAt: Date.now()
    });
    return true;
  } catch (e) {
    console.error('Sipariş güncellenemedi:', e);
    return false;
  }
}

async function deleteOrder(id) {
  try {
    await deleteDoc(doc(db, COLLECTIONS.ORDERS, id));
    return true;
  } catch (e) {
    console.error('Sipariş silinemedi:', e);
    return false;
  }
}

// ===========================================================
// KULLANICILAR (mevcut, korundu) — phone = document ID
// ===========================================================
async function getUsers() {
  try {
    const snapshot = await getDocs(collection(db, COLLECTIONS.USERS));
    const users = [];
    snapshot.forEach(d => users.push({ id: d.id, ...d.data() }));
    return users;
  } catch (e) {
    console.error('Kullanıcılar alınamadı:', e);
    return [];
  }
}

async function getUserByPhone(phone) {
  try {
    const docSnap = await getDoc(doc(db, COLLECTIONS.USERS, phone));
    if (docSnap.exists()) return { id: docSnap.id, ...docSnap.data() };
    return null;
  } catch (e) {
    console.error('Kullanıcı alınamadı:', e);
    return null;
  }
}

async function addUser(user) {
  try {
    await setDoc(doc(db, COLLECTIONS.USERS, user.phone), {
      ...user,
      createdAt: Date.now()
    });
    return true;
  } catch (e) {
    console.error('Kullanıcı eklenemedi:', e);
    return false;
  }
}

async function deleteUser(phone) {
  try {
    await deleteDoc(doc(db, COLLECTIONS.USERS, phone));
    return true;
  } catch (e) {
    console.error('Kullanıcı silinemedi:', e);
    return false;
  }
}

// ===========================================================
// İNDİRİMLER (mevcut, korundu) — phone = document ID
// ===========================================================
async function getDiscounts() {
  try {
    const snapshot = await getDocs(collection(db, COLLECTIONS.DISCOUNTS));
    const discounts = {};
    snapshot.forEach(d => { discounts[d.id] = d.data(); });
    return discounts;
  } catch (e) {
    console.error('İndirimler alınamadı:', e);
    return {};
  }
}

async function setDiscount(phone, minAmount, percent) {
  try {
    const p = Math.max(0, Math.min(100, Math.floor(Number(percent) || 0)));
    const m = Math.max(0, Math.floor(Number(minAmount) || 0));
    if (p === 0) {
      await deleteDoc(doc(db, COLLECTIONS.DISCOUNTS, phone));
    } else {
      await setDoc(doc(db, COLLECTIONS.DISCOUNTS, phone), {
        minAmount: m,
        percent: p,
        updatedAt: Date.now()
      });
    }
    return true;
  } catch (e) {
    console.error('İndirim kaydedilemedi:', e);
    return false;
  }
}

// ===========================================================
// ADMIN ŞİFRESİ (mevcut, korundu)
// ===========================================================
async function getAdminPassword() {
  try {
    const docSnap = await getDoc(doc(db, COLLECTIONS.SETTINGS, 'admin'));
    if (docSnap.exists() && docSnap.data().password) return docSnap.data().password;
    await setDoc(doc(db, COLLECTIONS.SETTINGS, 'admin'), {
      password: DEFAULT_ADMIN_PASSWORD,
      updatedAt: Date.now()
    });
    return DEFAULT_ADMIN_PASSWORD;
  } catch (e) {
    console.error('Şifre alınamadı:', e);
    return DEFAULT_ADMIN_PASSWORD;
  }
}

async function setAdminPassword(newPassword) {
  try {
    await setDoc(doc(db, COLLECTIONS.SETTINGS, 'admin'), {
      password: newPassword,
      updatedAt: Date.now()
    });
    return true;
  } catch (e) {
    console.error('Şifre güncellenemedi:', e);
    return false;
  }
}

// ===========================================================
// YENİ: KAMPANYALAR (prompt madde 5)
// ===========================================================
async function getKampanyalar() {
  try {
    const snapshot = await getDocs(collection(db, COLLECTIONS.KAMPANYALAR));
    const arr = [];
    snapshot.forEach(d => arr.push({ id: d.id, ...d.data() }));
    return arr;
  } catch (e) {
    console.error('Kampanyalar alınamadı:', e);
    return [];
  }
}

async function addKampanya(kampanya) {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.KAMPANYALAR), {
      ...kampanya,
      yayinda: kampanya.yayinda || false,
      createdAt: Date.now()
    });
    return docRef.id;
  } catch (e) {
    console.error('Kampanya eklenemedi:', e);
    return null;
  }
}

async function updateKampanya(id, updates) {
  try {
    await updateDoc(doc(db, COLLECTIONS.KAMPANYALAR, id), {
      ...updates,
      updatedAt: Date.now()
    });
    return true;
  } catch (e) {
    console.error('Kampanya güncellenemedi:', e);
    return false;
  }
}

async function deleteKampanya(id) {
  try {
    await deleteDoc(doc(db, COLLECTIONS.KAMPANYALAR, id));
    return true;
  } catch (e) {
    console.error('Kampanya silinemedi:', e);
    return false;
  }
}

// ===========================================================
// YENİ: MASALAR (prompt madde 4 — masa krokisi)
// ===========================================================
async function getMasalar() {
  try {
    const snapshot = await getDocs(collection(db, COLLECTIONS.MASALAR));
    const arr = [];
    snapshot.forEach(d => arr.push({ id: d.id, ...d.data() }));
    return arr;
  } catch (e) {
    console.error('Masalar alınamadı:', e);
    return [];
  }
}

async function addMasa(masa) {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.MASALAR), {
      ...masa,
      createdAt: Date.now()
    });
    return docRef.id;
  } catch (e) {
    console.error('Masa eklenemedi:', e);
    return null;
  }
}

async function updateMasa(id, updates) {
  try {
    await updateDoc(doc(db, COLLECTIONS.MASALAR, id), updates);
    return true;
  } catch (e) {
    console.error('Masa güncellenemedi:', e);
    return false;
  }
}

async function deleteMasa(id) {
  try {
    await deleteDoc(doc(db, COLLECTIONS.MASALAR, id));
    return true;
  } catch (e) {
    console.error('Masa silinemedi:', e);
    return false;
  }
}

// ===========================================================
// YENİ: GERÇEK ZAMANLI DİNLEYİCİLER (prompt madde 2)
// ===========================================================
function dinleMenuItems(callback) {
  return onSnapshot(
    query(collection(db, COLLECTIONS.MENU), orderBy('sira', 'asc')),
    snap => callback(snap.docs.map(d => ({ id: d.id, ...d.data() })))
  );
}

function dinleKampanyalar(callback) {
  return onSnapshot(
    collection(db, COLLECTIONS.KAMPANYALAR),
    snap => callback(snap.docs.map(d => ({ id: d.id, ...d.data() })))
  );
}

function dinleOrders(callback) {
  return onSnapshot(
    query(collection(db, COLLECTIONS.ORDERS), orderBy('createdAt', 'desc')),
    snap => callback(snap.docs.map(d => ({ id: d.id, ...d.data() })))
  );
}

function dinleMasalar(callback) {
  return onSnapshot(
    collection(db, COLLECTIONS.MASALAR),
    snap => callback(snap.docs.map(d => ({ id: d.id, ...d.data() })))
  );
}

// ===========================================================
// EXPORT
// ===========================================================
export {
  db, storage, auth, COLLECTIONS, DEFAULT_ADMIN_PASSWORD,

  // Auth (admin girişi)
  signInWithEmailAndPassword, sendPasswordResetEmail, signOut, onAuthStateChanged,
  setPersistence, browserSessionPersistence, browserLocalPersistence,

  // Storage
  uploadImage, deleteImage,

  // Menü (mevcut)
  getMenuItems, addMenuItem, updateMenuItem, deleteMenuItem,

  // Siparişler (mevcut)
  getOrders, addOrder, updateOrder, deleteOrder,

  // Kullanıcılar (mevcut)
  getUsers, getUserByPhone, addUser, deleteUser,

  // İndirimler (mevcut)
  getDiscounts, setDiscount,

  // Admin (mevcut)
  getAdminPassword, setAdminPassword,

  // Kampanyalar (YENİ)
  getKampanyalar, addKampanya, updateKampanya, deleteKampanya,

  // Masalar (YENİ)
  getMasalar, addMasa, updateMasa, deleteMasa,

  // Gerçek zamanlı (YENİ)
  dinleMenuItems, dinleKampanyalar, dinleOrders, dinleMasalar,

  // Firestore yardımcıları
  collection, doc, getDoc, getDocs, setDoc, addDoc, updateDoc, deleteDoc,
  query, where, orderBy, onSnapshot,
  ref, uploadString, deleteObject, getDownloadURL
};
