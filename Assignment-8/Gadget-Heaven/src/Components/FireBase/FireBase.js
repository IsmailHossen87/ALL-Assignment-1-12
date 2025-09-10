// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCmzqzzKkciaJyeDWe2MfVliamjLZHvva0",
  authDomain: "gadget-heaven2.firebaseapp.com",
  projectId: "gadget-heaven2",
  storageBucket: "gadget-heaven2.firebasestorage.app",
  messagingSenderId: "948547042157",
  appId: "1:948547042157:web:8f904b24edc4bfefeeb864"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
export default auth;