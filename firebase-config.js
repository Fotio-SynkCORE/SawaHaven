// SAWA HAVEN - FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyBtntpVgjMEf62qLd8UJFQw7qK8DskStFM",
  authDomain: "sawa-haven-90911.firebaseapp.com",
  projectId: "sawa-haven-90911",
  storageBucket: "sawa-haven-90911.firebasestorage.app",
  messagingSenderId: "611227136374",
  appId: "1:611227136374:web:a12d2db9b0122dbd6bca57"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

console.log("Sawa Haven: Firebase connected ✅");