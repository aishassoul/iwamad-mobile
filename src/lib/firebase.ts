import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { initializeAuth } from 'firebase/auth';
import { persistence } from './authPersistence';

const firebaseConfig = {
  apiKey: 'AIzaSyA1-a6F6bwompabCiNDEo1CtipWuYM_F48',
  authDomain: 'iwamad-chat-9c977.firebaseapp.com',
  databaseURL: 'https://iwamad-chat-9c977-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-9c977',
  storageBucket: 'iwamad-chat-9c977.firebasestorage.app',
  messagingSenderId: '1013496613192',
  appId: '1:1013496613192:web:f465efc993e08f0f6b4b7d',
  measurementId: 'G-XXZQB31W48',
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });
