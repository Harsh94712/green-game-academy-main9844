import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBWaccNyjRgnfB77TOse538I32bR2T5C50",
  authDomain: "learnville-3b3bf.firebaseapp.com",
  projectId: "learnville-3b3bf",
  storageBucket: "learnville-3b3bf.firebasestorage.app",
  messagingSenderId: "396325398530",
  appId: "1:396325398530:web:d485de596fc4d012fd5f1b",
  measurementId: "G-FPNBHYDEGD"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const analytics = getAnalytics(app);



export { app, auth, db, analytics };