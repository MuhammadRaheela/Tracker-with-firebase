import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase, ref, push, set, onValue, remove, update } from "firebase/database";



const firebaseConfig = {
  apiKey: "AIzaSyCAOGOZwf5ebrNAKjYNxGCqOKU-hHeGJaY",
  authDomain: "react-project-595c0.firebaseapp.com",
  databaseURL: "https://react-project-595c0-default-rtdb.firebaseio.com",
  projectId: "react-project-595c0",
  storageBucket: "react-project-595c0.firebasestorage.app",
  messagingSenderId: "242399710967",
  appId: "1:242399710967:web:7e19097ef3db580f2e0df2"
};



const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export const auth = getAuth(app)
export { db, ref, push, set, onValue, remove, update };



