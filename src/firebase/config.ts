import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getFunctions } from 'firebase/functions';

const firebaseConfig = {
  apiKey: "AIzaSyAbWoZ0JimNKmSIWwkxxl2wiJsbSHtQFlk",
  authDomain: "grok-project-75.firebaseapp.com",
  projectId: "grok-project-75",
  storageBucket: "grok-project-75.firebasestorage.app",
  messagingSenderId: "369824475198",
  appId: "1:369824475198:web:cdfe422ba6ce117f98896f"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const functions = getFunctions(app);