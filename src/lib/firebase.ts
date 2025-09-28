
// Import the functions you need from the SDKs
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCS7l7ZUTUBC4zjChUf4zvxxD60OczNUOU",
  authDomain: "pindvd.firebaseapp.com",
  projectId: "pindvd",
  storageBucket: "pindvd.appspot.com",
  messagingSenderId: "519052472464",
  appId: "1:519052472464:web:2b686942a9f35a33e66815",
  measurementId: "G-N3SKBNET09"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

let analytics;
if (typeof window !== 'undefined') {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  });
}

export { app, auth, db, storage, GoogleAuthProvider };
