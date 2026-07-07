import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDqPv4xL3-L89xyhIrry2daujwcoALPVmY",
  authDomain: "link-sharing-app-6937e.firebaseapp.com",
  projectId: "link-sharing-app-6937e",
  storageBucket: "link-sharing-app-6937e.firebasestorage.app",
  messagingSenderId: "573443276166",
  appId: "1:573443276166:web:47e2c6df2d94f652838007",
  measurementId: "G-ND3BT9H04N"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;