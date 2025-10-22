import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyA5PNTAsdgq9_A6M1gHgApg17eVbC4sPy0",
  authDomain: "mobile-lista-alunos.firebaseapp.com",
  projectId: "mobile-lista-alunos",
  storageBucket: "mobile-lista-alunos.appspot.com",
  messagingSenderId: "985377518447",
  appId: "1:985377518447:web:c4c179273b99ae31a8ae9a",
  databaseURL: "https://mobile-lista-alunos-default-rtdb.firebaseio.com/" 
};


const app = initializeApp(firebaseConfig);

const db = getDatabase(app);

export { db };