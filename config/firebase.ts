// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getReactNativePersistence, initializeAuth } from "firebase/auth";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBH-FqYuUsLFNojpZ9mhwj2NJ44lUe2UkM",
  authDomain: "pace-9247f.firebaseapp.com",
  projectId: "pace-9247f",
  storageBucket: "pace-9247f.firebasestorage.app",
  messagingSenderId: "374316213916",
  appId: "1:374316213916:web:132d622406e40ee2fb2f59",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const firestore = getFirestore(app);
