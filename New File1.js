import { initializeApp } from "firebase/app";
import { getDatabase, ref, update } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyB2eFQMT8Jy8l-6ynNl0xTF4M_9qDP24cY",
  authDomain: "ff-cash-battle-royal.firebaseapp.com",
  databaseURL: "https://ff-cash-battle-royal-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ff-cash-battle-royal",
  storageBucket: "ff-cash-battle-royal.firebasestorage.app",
  messagingSenderId: "482193232589",
  appId: "1:482193232589:web:8452d3534503a07f254f84",
  measurementId: "G-77ZH595J9T"
};

// ইনিশিয়ালাইজেশন
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// কানেক্ট ডেভেলপার বাটন ফাংশন
function connectDeveloper(userId) {
    const userRef = ref(db, 'users/' + userId);
    
    // ডাটাবেসে ইউজারকে ডেভেলপার হিসেবে আপডেট করা
    update(userRef, {
        role: "developer",
        isDeveloperConnected: true
    }).then(() => {
        alert("Developer Panel Connected Successfully!");
    }).catch((error) => {
        console.error("Error connecting:", error);
    });
}