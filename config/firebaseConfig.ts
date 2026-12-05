import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: 'campuslostandfound-775d7.firebaseapp.com',
  projectId: 'campuslostandfound-775d7',
  storageBucket: 'campuslostandfound-775d7.firebasestorage.app',
  messagingSenderId: '873627108041',
  appId: '1:873627108041:web:cf1c85a70e63cb923e0318'
};
export const db = getFirestore(getApps().length ? getApp() : initializeApp(firebaseConfig));
