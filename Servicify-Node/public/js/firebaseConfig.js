import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyABmpMk-k_87mLbxZR7OP9JWJmb2fww0hw",
  authDomain: "servicify-23c97.firebaseapp.com",
  projectId: "servicify-23c97",
  storageBucket: "servicify-23c97.firebasestorage.app",
  messagingSenderId: "287418209622",
  appId: "1:287418209622:web:b8c67009e44c1d8223f2f7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);