// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCJNlCKTBz1sasb4Xf00IDDUTRSqajfGVE",
  authDomain: "auth-integration-two.firebaseapp.com",
  projectId: "auth-integration-two",
  storageBucket: "auth-integration-two.firebasestorage.app",
  messagingSenderId: "894914671877",
  appId: "1:894914671877:web:2c339aa9a02c2438f1336c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)