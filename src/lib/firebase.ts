// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDOawKruNpEy4426Z8UTKR8UEDbNngZqlU",
  authDomain: "gantar-landing.firebaseapp.com",
  projectId: "gantar-landing",
  storageBucket: "gantar-landing.firebasestorage.app",
  messagingSenderId: "117692187512",
  appId: "1:117692187512:web:cdeea2f2c4d917b8cdbe8d",
  measurementId: "G-9RL9GYF9G9"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

let analytics;
if (typeof window !== 'undefined') {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  });
}

export { app, auth, db, GoogleAuthProvider };
