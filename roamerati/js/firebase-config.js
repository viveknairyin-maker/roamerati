/**
 * Firebase App + Auth singleton (modular SDK v12 from CDN).
 *
 * IMPORTANT: Replace the placeholder firebaseConfig below with your project
 * values from Firebase Console → Project settings → Your apps → SDK setup.
 */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js';

// --- Paste your real config here (replace every YOUR_* value) ---
const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_AUTH_DOMAIN',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_STORAGE_BUCKET',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

// Single app instance for the whole site
const app = initializeApp(firebaseConfig);

// Auth instance (Email/Password enabled in Firebase Console → Authentication → Sign-in method)
const auth = getAuth(app);

export { app, auth, firebaseConfig };
