// Import the functions you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your Firebase config (from Firebase Console → Project Settings)
const firebaseConfig = {
  apiKey: "AIzaSyCz38pGQPp7Bu6qCqBVUX2zBVFiqPkRTvU",
  authDomain: "feedback-app-bpto.firebaseapp.com",
  projectId: "feedback-app-bpto",
  storageBucket: "feedback-app-bpto.firebasestorage.app",
  messagingSenderId: "655787545870",
  appId: "1:655787545870:web:f8683ede06d0d835b6f35f",
  measurementId: "G-3GKT81XS51"
};

// ✅ Initialize Firebase only once
const app = initializeApp(firebaseConfig);

// ✅ Export Firestore instance
export const db = getFirestore(app);
