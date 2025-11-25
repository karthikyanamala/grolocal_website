// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';

import { initializeApp, getApps, getApp } from 'firebase/app';
import { provideFirebaseApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { provideHttpClient } from '@angular/common/http';
// --- your firebase config (keep it secure in production) ---
const firebaseConfig = {
  apiKey: "AIzaSyCjZL5gxJm1rXXuimCwsGT86O7UWNSQthU",
  authDomain: "grolocalwebsite.firebaseapp.com",
  projectId: "grolocalwebsite",
  storageBucket: "grolocalwebsite.firebasestorage.app",
  messagingSenderId: "82935979348",
  appId: "1:82935979348:web:3f283d550de4ac776fbcc1"
};

// Initialize the Firebase app exactly once and reuse it below.
// getApps() returns an array of initialized apps; create only if none exist.
const firebaseApp = (getApps().length === 0) ? initializeApp(firebaseConfig) : getApp();

bootstrapApplication(AppComponent, {
  providers: [
    // reuse the app we just created (or the existing one)
     provideHttpClient(),
    provideFirebaseApp(() => firebaseApp),
    // provide Firestore bound to the same app
    provideFirestore(() => getFirestore(firebaseApp))
  ]
})
.then(() => {
  // Optional: tiny delayed class to trigger CSS staggered animations
  // This ensures animations run only after bootstrapping DOM exists.
  setTimeout(() => {
    const inner = document.querySelector('.promise-fruity .inner') || document.querySelector('.promise-fruity .inner.appear');
    if (inner) inner.classList.add('appear');
  }, 60);
})
.catch(err => {
  console.error('Bootstrap error:', err);
});