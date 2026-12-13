import { initializeApp } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDBja0R9PWxv2Dffa8C_jgxIHxX95fSGCg",
    authDomain: "ethack-b6475.firebaseapp.com",
    projectId: "ethack-b6475",
    storageBucket: "ethack-b6475.firebasestorage.app",
    messagingSenderId: "1058638784648",
    appId: "1:1058638784648:web:aaf376c1e1b38f9fff973d",
    measurementId: "G-MSQDJG3FGB"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);