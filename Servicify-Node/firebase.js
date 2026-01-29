// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { Auth } from "firebase-admin/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyABmpMk-k_87mLbxZR7OP9JWJmb2fww0hw",
  authDomain: "servicify-23c97.firebaseapp.com",
  projectId: "servicify-23c97",
  storageBucket: "servicify-23c97.firebasestorage.app",
  messagingSenderId: "287418209622",
  appId: "1:287418209622:web:b8c67009e44c1d8223f2f7",
  measurementId: "G-1ZWDMJ5JMB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);