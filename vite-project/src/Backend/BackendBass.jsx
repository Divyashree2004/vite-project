// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import {getAuth} from 'firebase/auth'

import {getFirestore} from 'firebase/firestore'



// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAuVEcUlY6DfVrQyvlRMo3iYlRt9EhJVqE",
  authDomain: "ecart-5b195.firebaseapp.com",
  projectId: "ecart-5b195",
  storageBucket: "ecart-5b195.firebasestorage.app",
  messagingSenderId: "329877373392",
  appId: "1:329877373392:web:088ac648a95637115bf9d5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const _Auth = getAuth(app)
export const _DB = getFirestore(app)