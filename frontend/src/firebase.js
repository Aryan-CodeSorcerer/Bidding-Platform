// src/firebase.js
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  getIdToken,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA9fAgisK-lrbPvN0dgiwTciA9DV_xbR1g",
  authDomain: "auctionly-bid.firebaseapp.com",
  projectId: "auctionly-bid",
  storageBucket: "auctionly-bid.firebasestorage.app",
  messagingSenderId: "82043959108",
  appId: "1:82043959108:web:47a57e8cf5e0d5ea4e4911",
  measurementId: "G-Z7MHLGS4PQ",
};

const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
const googleProvider = new GoogleAuthProvider();

/** Helpers used by the slice */
export async function signInWithGooglePopup() {
  return await signInWithPopup(auth, googleProvider);
}

export async function signInWithEmailPassword(email, password) {
  return await signInWithEmailAndPassword(auth, email, password);
}

export async function createUserWithEmailPassword(email, password) {
  return await createUserWithEmailAndPassword(auth, email, password);
}

export async function signOutUser() {
  return await signOut(auth);
}

export async function getIdTokenForUser(user) {
  if (!user) return null;
  // use firebase auth to get token
  return await getIdToken(user, /* forceRefresh */ false);
}

// Optional: subscribe to auth state changes (if you want to auto-sync on startup)
export function onAuthStateChangedListener(callback) {
  return onAuthStateChanged(auth, callback);
}

export default firebaseApp;
