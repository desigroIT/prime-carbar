import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBeXf0AuP74TwmAWIA13g4ecyv9gKu2Q2I",
  authDomain: "primecarbar-dce43.firebaseapp.com",
  projectId: "primecarbar-dce43",
  storageBucket: "primecarbar-dce43.firebasestorage.app",
  messagingSenderId: "50313940930",
  appId: "1:50313940930:web:c5160cdfa03a6743e3d05b",
  measurementId: "G-WGRXP7RFL1"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Firestore
const db = getFirestore(app);

// Initialize Analytics conditionally (only runs on client-side)
let analytics;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  });
}

export { app, analytics, db };

