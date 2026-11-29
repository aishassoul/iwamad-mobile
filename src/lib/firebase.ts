import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSy...твой ключ...',
  authDomain: 'iwamad-chat-9c977.firebaseapp.com',
  databaseURL: 'https://iwamad-chat-9c977-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-9c977',
  storageBucket: 'iwamad-chat-9c977.firebasestorage.app',
  messagingSenderId: '1013496613192',
  appId: '1:1013496613192:web:...твой id...',
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);