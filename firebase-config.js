// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore, collection, onSnapshot, addDoc, updateDoc,
  deleteDoc, doc, query, orderBy, where, getDocs, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import {
  getStorage, ref, uploadBytes, getDownloadURL
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyDv5jWpxAdeZ-MLWnOgJ-TkFbDQP4hn9Qs",
  authDomain: "ramiz-yemek-batman.firebaseapp.com",
  projectId: "ramiz-yemek-batman",
  storageBucket: "ramiz-yemek-batman.firebasestorage.app",
  messagingSenderId: "215907061397",
  appId: "1:215907061397:web:6d68fea3fecf55712ad59c"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
export {
  collection, onSnapshot, addDoc, updateDoc, deleteDoc,
  doc, query, orderBy, where, getDocs, serverTimestamp,
  ref, uploadBytes, getDownloadURL
};

// Yardımcı: Masa bilgisi (Salon/Teras) — localStorage'da tutulur
export function masaAl() {
  const m = localStorage.getItem("masa");
  return m ? JSON.parse(m) : { salon: "Salon", no: 1 };
}
export function masaKaydet(masa) {
  localStorage.setItem("masa", JSON.stringify(masa));
}
