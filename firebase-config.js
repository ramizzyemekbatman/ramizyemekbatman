// ============================================================
// FIREBASE BAĞLANTI DOSYASI — Ramiz Köfte Batman
// Tüm Fonksiyonlar (Menü, Kampanya, Sipariş, Kullanıcı vb.)
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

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

const COLLECTIONS = {
  MENU: 'menu_items',
  ORDERS: 'orders',
  USERS: 'users',
  DISCOUNTS: 'discounts',
  SETTINGS: 'settings',
  CAMPAIGNS: 'campaigns'
};

const DEFAULT_ADMIN_PASSWORD = 'ramiz2026';

// ============================================================
// MENÜ FONKSİYONLARI
// ============================================================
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

async function getMenuItemsByCategory(cat) {
  try {
    const q = query(collection(db, COLLECTIONS.MENU), where('category', '==', cat));
    const snapshot = await getDocs(q);
    const items = [];
    snapshot.forEach(d => items.push({ id: d.id, ...d.data() }));
    return items;
  } catch (e) {
    console.error('Kategori alınamadı:', e);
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

// ============================================================
// KAMPANYA FONKSİYONLARI (YENİ)
// ============================================================
async function getCampaigns() {
  try {
    const snapshot = await getDocs(collection(db, COLLECTIONS.CAMPAIGNS));
    const campaigns = [];
    snapshot.forEach(d => campaigns.push({ id: d.id, ...d.data() }));
    return campaigns;
  } catch (e) {
    console.error('Kampanyalar alınamadı:', e);
    return [];
  }
}

async function addCampaign(campaign) {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.CAMPAIGNS), {
      ...campaign,
      createdAt: Date.now()
    });
    return docRef.id;
  } catch (e) {
    console.error('Kampanya eklenemedi:', e);
    return null;
  }
}

async function updateCampaign(id, updates) {
  try {
    await updateDoc(doc(db, COLLECTIONS.CAMPAIGNS, id), {
      ...updates,
      updatedAt: Date.now()
    });
    return true;
  } catch (e) {
    console.error('Kampanya güncellenemedi:', e);
    return false;
  }
}

async function deleteCampaign(id) {
  try {
    await deleteDoc(doc(db, COLLECTIONS.CAMPAIGNS, id));
    return true;
  } catch (e) {
    console.error('Kampanya silinemedi:', e);
    return false;
  }
}

// ============================================================
// SİPARİŞ FONKSİYONLARI
// ============================================================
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

// ============================================================
// KULLANICI FONKSİYONLARI
// ============================================================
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

// ============================================================
// İNDİRİM FONKSİYONLARI
// ============================================================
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

// ============================================================
// ADMIN ŞİFRESİ
// ============================================================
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

// ============================================================
// EXPORT
// ============================================================
export {
  db, COLLECTIONS, DEFAULT_ADMIN_PASSWORD,
  getMenuItems, getMenuItemsByCategory, addMenuItem, updateMenuItem, deleteMenuItem,
  getCampaigns, addCampaign, updateCampaign, deleteCampaign,
  getOrders, addOrder, updateOrder, deleteOrder,
  getUsers, getUserByPhone, addUser, deleteUser,
  getDiscounts, setDiscount,
  getAdminPassword, setAdminPassword
};
