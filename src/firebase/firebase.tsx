import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID
}

// Avisa no console se alguma variável de ambiente não foi configurada
const variaveisFaltando = Object.entries(firebaseConfig)
    .filter(([, valor]) => !valor)
    .map(([chave]) => chave)

if (variaveisFaltando.length > 0) {
    console.error(`Configuração do Firebase incompleta no .env: ${variaveisFaltando.join(', ')}`)
}

const app = initializeApp(firebaseConfig)

export const autenticacao = getAuth(app)
export const banco = getFirestore(app)
