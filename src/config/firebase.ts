import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAhxruSCZ0svm5VbySU1H1OILOUz9MBe98",
  authDomain: "primecarbar-c90a5.firebaseapp.com",
  projectId: "primecarbar-c90a5",
  storageBucket: "primecarbar-c90a5.firebasestorage.app",
  messagingSenderId: "199066028362",
  appId: "1:199066028362:web:169f2906b034bf27cf19b3",
  measurementId: "G-GP1HDEBDYX"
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

