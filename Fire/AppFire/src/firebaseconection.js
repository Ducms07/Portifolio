import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore'
import { initializeAuth, getReactNativePersistence } from 'firebase/auth'
import  AsyncStorage  from "@react-native-async-storage/async-storage";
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
const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
})

export { db, auth };
