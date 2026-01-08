// Importa solo lo que necesitas de Firebase
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Tu configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBFUZVdX_s2j61m5bBKJtbxs6Ugmx1ppdc",
  authDomain: "recetas-82eaf.firebaseapp.com",
  projectId: "recetas-82eaf",
  storageBucket: "recetas-82eaf.appspot.com",
  messagingSenderId: "619311079288",
  appId: "1:619311079288:web:7219942d508f9f08d8f28d",
  measurementId: "G-270SX980TS"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Inicializa Auth y Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);
