// ============================================================
// FIREBASE BAĞLANTI DOSYASI — Ramiz Köfte Batman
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

// MENÜ FONKSİYONLARI
async function getMenuItems() {
  try {
    const snapshot = await getDocs(collection(db, COLLECTIONS.MENU));
    const items = [];
    snapshot.forEach(d => items.push({ id: d.id, ...d.data() }));
    return items;
  } catch (e) { console.error(e); return []; }
}

async function addMenuItem(item) {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.MENU), { ...item, createdAt: Date.now() });
    return docRef.id;
  } catch (e) { console.error(e); return null; }
}

async function updateMenuItem(id, updates) {
  try {
    await updateDoc(doc(db, COLLECTIONS.MENU, id), { ...updates, updatedAt: Date.now() });
    return true;
  } catch (e) { console.error(e); return false; }
}

async function deleteMenuItem(id) {
  try {
    await deleteDoc(doc(db, COLLECTIONS.MENU, id));
    return true;
  } catch (e) { console.error(e); return false; }
}

// KAMPANYA FONKSİYONLARI
async function getCampaigns() {
  try {
    const snapshot = await getDocs(collection(db, COLLECTIONS.CAMPAIGNS));
    const campaigns = [];
    snapshot.forEach(d => campaigns.push({ id: d.id, ...d.data() }));
    return campaigns;
  } catch (e) { console.error('Kampanya çekme hatası:', e); return []; }
}

async function addCampaign(campaign) {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.CAMPAIGNS), { ...campaign, createdAt: Date.now() });
    return docRef.id;
  } catch (e) { console.error('Kampanya ekleme hatası:', e); return null; }
}

async function updateCampaign(id, updates) {
  try {
    await updateDoc(doc(db, COLLECTIONS.CAMPAIGNS, id), { ...updates, updatedAt: Date.now() });
    return true;
  } catch (e) { console.error(e); return false; }
}

async function deleteCampaign(id) {
  try {
    await deleteDoc(doc(db, COLLECTIONS.CAMPAIGNS, id));
    return true;
  } catch (e) { console.error(e); return false; }
}

// SİPARİŞ FONKSİYONLARI
async function getOrders() {
  try {
    const snapshot = await getDocs(collection(db, COLLECTIONS.ORDERS));
    const orders = [];
    snapshot.forEach(d => orders.push({ id: d.id, ...d.data() }));
    return orders;
  } catch (e) { console.error(e); return []; }
}

async function addOrder(order) {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.ORDERS), { ...order, createdAt: Date.now() });
    return docRef.id;
  } catch (e) { return null; }
}

async function updateOrder(id, updates) {
  try {
    await updateDoc(doc(db, COLLECTIONS.ORDERS, id), { ...updates, updatedAt: Date.now() });
    return true;
  } catch (e) { return false; }
}

async function deleteOrder(id) {
  try {
    await deleteDoc(doc(db, COLLECTIONS.ORDERS, id));
    return true;
  } catch (e) { return false; }
}

// EXPORT
export {
  db, COLLECTIONS,
  getMenuItems, addMenuItem, updateMenuItem, deleteMenuItem,
  getCampaigns, addCampaign, updateCampaign, deleteCampaign,
  getOrders, addOrder, updateOrder, deleteOrder
};
