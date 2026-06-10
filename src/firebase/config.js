// src/firebase/config.js

import { initializeApp, getApp, getApps } from 'firebase/app';
import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: 'AIzaSyBFJQaKvJiCC9FKbQ8_qvRJ6wInKwxptQk',
  authDomain: 'mobilechatapp-98bd1.firebaseapp.com',
  projectId: 'mobilechatapp-98bd1',
  storageBucket: 'mobilechatapp-98bd1.firebasestorage.app',
  messagingSenderId: '826082898210',
  appId: '1:826082898210:web:bc744765ecc504db9b357b',
  measurementId: 'G-E7FRCQ5KBJ',
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

let auth;

try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  auth = getAuth(app);
}

const db = getFirestore(app);

export { auth, db };
export default app;