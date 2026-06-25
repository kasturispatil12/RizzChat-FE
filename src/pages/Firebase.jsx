// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB5ucrjEVfomHltUqJUrqBvOWGF06yxQeU",
  authDomain: "auth-o6-12-2006.firebaseapp.com",
  projectId: "auth-o6-12-2006",
  storageBucket: "auth-o6-12-2006.firebasestorage.app",
  messagingSenderId: "1082813691425",
  appId: "1:1082813691425:web:942f15fc2ff3faca651560",
  measurementId: "G-SS5LCHSK2C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


export default app;