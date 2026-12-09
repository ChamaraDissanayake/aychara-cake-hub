import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAYDtQwE6e8MzsoNa-6T4Z7mFcq6lxC06U",
  authDomain: "aychara-cake-hub.firebaseapp.com",
  projectId: "aychara-cake-hub",
  storageBucket: "aychara-cake-hub.firebasestorage.app",
  messagingSenderId: "419161406391",
  appId: "1:419161406391:web:5813c0a4e283f646b5c632",
  measurementId: "G-H80749FC0G"
};

const app = initializeApp(firebaseConfig);

const analyticsPromise = isSupported().then((supported) =>
  supported ? getAnalytics(app) : null
);

export { app, analyticsPromise };