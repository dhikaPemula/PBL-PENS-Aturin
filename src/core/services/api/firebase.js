// src/core/services/api/firebase.js
import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyDAkZbk1-2MXjo3NOvUMpSUomYYoPdQnZs",
  authDomain: "aturin-app.firebaseapp.com",
  projectId: "aturin-app",
  storageBucket: "aturin-app.firebasestorage.app",
  messagingSenderId: "63603832683",
  appId: "1:63603832683:web:5597926ae24769cf41be2e",
  measurementId: "G-74BQLBG750",
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

// ✅ Named export semuanya
export { app, messaging, getToken, onMessage };
