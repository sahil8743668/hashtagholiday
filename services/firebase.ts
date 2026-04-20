import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase with the platform-provided configuration
const app = initializeApp(firebaseConfig);

// Initialize Authentication and Firestore
// Important: Use the specific firestoreDatabaseId from the config
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

// Auth Providers
export const googleProvider = new GoogleAuthProvider();

// Connection Test (As per safety guidelines)
async function validateFirestoreConnection() {
  try {
    // We attempt a secure fetch to verify the client-server bridge
    await getDocFromServer(doc(db, '_connection_test_', 'init'));
    console.log("Firebase Infrastructure initialized successfully.");
  } catch (error) {
    if (error instanceof Error && error.message.includes('offline')) {
      console.warn("Firestore is initializing in offline mode. Please verify network or project permissions.");
    }
  }
}

// Ensure connection is valid on module load
validateFirestoreConnection();
