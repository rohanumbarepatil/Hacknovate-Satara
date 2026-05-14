import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDoSvP5bBU1eAA_sOSTGMg9lWEiN1ccaPI",
  authDomain: "hacknovate-d863a.firebaseapp.com",
  databaseURL: "https://hacknovate-d863a-default-rtdb.firebaseio.com",
  projectId: "hacknovate-d863a",
  storageBucket: "hacknovate-d863a.firebasestorage.app",
  messagingSenderId: "238202968190",
  appId: "1:238202968190:web:a18a02f5829a770b3c602f",
  measurementId: "G-FVB3ZPMD8T"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);