

import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

// Configuración de tu proyecto Firebase
const firebaseConfig = {
  apiKey: "*****************************",
  authDomain: "*****************************",
  databaseURL: "*****************************",
  projectId: "app-web-6e519",
  storageBucket: "*****************************",
  messagingSenderId: "*****************************",
  appId: "*****************************",
  measurementId: "*****************************"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar servicios
const database = getDatabase(app);
const auth = getAuth(app);

console.log('🔥 Firebase inicializado correctamente');

// Exportar para usar en otros archivos
export { app, database, auth };