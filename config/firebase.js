import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { Platform } from 'react-native';
import { getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || 'AIzaSyC9PA2Co2WGQXBd-4_VCqh8-BqoBkeBhJc',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || 'fittrack-7449d.firebaseapp.com',
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || 'fittrack-7449d',
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || 'fittrack-7449d.firebasestorage.app',
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '627243657001',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || '1:627243657001:web:a4d6815d365833f212b938',
};
export const firebaseConfigured = Object.values(firebaseConfig).every(Boolean);
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
let auth;
if (Platform.OS === 'web') {
  auth = getAuth(app);
} else {
  try { auth = initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) }); }
  catch (error) { if (error.code === 'auth/already-initialized') auth = getAuth(app); else throw error; }
}
const db = getFirestore(app);
export { auth, db, firebaseConfig };
