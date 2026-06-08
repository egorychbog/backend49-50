// Import the functions you need from the SDKs you need
import { initializeApp } from "";
import { getAnalytics } from "";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBVCQn_nWWJst89W0LyQOg_nMWS8ZChvzc",
  authDomain: "restaurant-app-54426.firebaseapp.com",
  projectId: "restaurant-app-54426",
  storageBucket: "restaurant-app-54426.firebasestorage.app",
  messagingSenderId: "506910589592",
  appId: "1:506910589592:web:b7612c99c08a26c74c06ed",
  measurementId: "G-WJJ8BKQR88"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);