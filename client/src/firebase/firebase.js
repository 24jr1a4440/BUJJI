import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCwG3eJLDj-zkvK2M8Ul5AJzawKR4QrGpk",
  authDomain: "bujji-2c721.firebaseapp.com",
  projectId: "bujji-2c721",
  storageBucket: "bujji-2c721.firebasestorage.app",
  messagingSenderId: "690349447730",
  appId: "1:690349447730:web:0b43a282f35c07381a3a2b",
  measurementId: "G-010EZHHLF1"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
