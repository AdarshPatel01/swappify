import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Firebase configuration
// Replace with your actual Firebase config from Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyA7yTCumTX7aEWEt4LMIEXDX6gsl_UEo68",
  authDomain: "swappify-5b106.firebaseapp.com",
  projectId: "swappify-5b106",
  storageBucket: "swappify-5b106.firebasestorage.app",
  messagingSenderId: "559327159745",
  appId: "1:559327159745:web:a3a4e594d27f4ead093b40",
  measurementId: "G-Q1WRWHFEM4"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
