
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyDYaNTenQs4Tf2WPT7IZJCUy3xdtCZVjQo",
  authDomain: "quiz-2e060.firebaseapp.com",
  projectId: "quiz-2e060",
  storageBucket: "quiz-2e060.firebasestorage.app",
  messagingSenderId: "119763428220",
  appId: "1:119763428220:web:f83714d077c8decbed3af9"
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);