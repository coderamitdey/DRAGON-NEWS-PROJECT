// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA8D-bEL8VKON9FVzTaZwq99nh1KNpTX4g",
  authDomain: "dragon-news-project-ccf18.firebaseapp.com",
  projectId: "dragon-news-project-ccf18",
  storageBucket: "dragon-news-project-ccf18.firebasestorage.app",
  messagingSenderId: "220884272559",
  appId: "1:220884272559:web:de92a762d9c90fc3e89b5a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;