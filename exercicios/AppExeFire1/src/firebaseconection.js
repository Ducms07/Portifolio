import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBB_mIMExCJ2Y_CvNJCNwZalfhecwrrGgs",
    authDomain: "devcurso-68147.firebaseapp.com",
    projectId: "devcurso-68147",
    storageBucket: "devcurso-68147.firebasestorage.app",
    messagingSenderId: "867886224268",
    appId: "1:867886224268:web:b72981586900212f4dfca9"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app)
export { db }