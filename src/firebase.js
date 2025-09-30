// src/firebase.js
import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyA1MYE9gtEz9AX60KJRTDT1nBAgUzxB-24",
  authDomain: "schedulem-675c4.firebaseapp.com",
  projectId: "schedulem-675c4",
  storageBucket: "schedulem-675c4.firebasestorage.app",
  messagingSenderId: "11107502895",
  appId: "1:11107502895:web:c74b1450fdea61dd692fda"
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const db = getFirestore(app)

export { auth, db, GoogleAuthProvider }
