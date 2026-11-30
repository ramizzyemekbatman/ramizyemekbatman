import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore, collection, doc, getDocs, addDoc, updateDoc, deleteDoc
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

const COLLECTIONS = { MENU: 'menu_items', ORDERS: 'orders', CAMPAIGNS: 'campaigns' };

// MENÜ
async function getMenuItems() {
  try { const s = await getDocs(collection(db, COLLECTIONS.MENU)); const i = []; s.forEach(d => i.push({ id: d.id, ...d.data() })); return i; } catch (e) { return []; }
}
async function addMenuItem(item) {
  try { const r = await addDoc(collection(db, COLLECTIONS.MENU), { ...item, createdAt: Date.now() }); return r.id; } catch (e) { return null; }
}
async function updateMenuItem(id, u) {
  try { await updateDoc(doc(db, COLLECTIONS.MENU, id), { ...u, updatedAt: Date.now() }); return true; } catch (e) { return false; }
}
async function deleteMenuItem(id) {
  try { await deleteDoc(doc(db, COLLECTIONS.MENU, id)); return true; } catch (e) { return false; }
}

// SİPARİŞLER
async function getOrders() {
  try { const s = await getDocs(collection(db, COLLECTIONS.ORDERS)); const o = []; s.forEach(d => o.push({ id: d.id, ...d.data() })); return o; } catch (e) { return []; }
}
async function addOrder(order) {
  try { const r = await addDoc(collection(db, COLLECTIONS.ORDERS), { ...order, createdAt: Date.now() }); return r.id; } catch (e) { return null; }
}
async function updateOrder(id, u) {
  try { await updateDoc(doc(db, COLLECTIONS.ORDERS, id), { ...u, updatedAt: Date.now() }); return true; } catch (e) { return false; }
}
async function deleteOrder(id) {
  try { await deleteDoc(doc(db, COLLECTIONS.ORDERS, id)); return true; } catch (e) { return false; }
}

// KAMPANYALAR
async function getCampaigns() {
  try { const s = await getDocs(collection(db, COLLECTIONS.CAMPAIGNS)); const c = []; s.forEach(d => c.push({ id: d.id, ...d.data() })); return c; } catch (e) { return []; }
}
async function addCampaign(c) {
  try { const r = await addDoc(collection(db, COLLECTIONS.CAMPAIGNS), { ...c, createdAt: Date.now() }); return r.id; } catch (e) { return null; }
}
async function updateCampaign(id, u) {
  try { await updateDoc(doc(db, COLLECTIONS.CAMPAIGNS, id), { ...u, updatedAt: Date.now() }); return true; } catch (e) { return false; }
}
async function deleteCampaign(id) {
  try { await deleteDoc(doc(db, COLLECTIONS.CAMPAIGNS, id)); return true; } catch (e) { return false; }
}

export {
  db, COLLECTIONS,
  getMenuItems, addMenuItem, updateMenuItem, deleteMenuItem,
  getOrders, addOrder, updateOrder, deleteOrder,
  getCampaigns, addCampaign, updateCampaign, deleteCampaign
};
