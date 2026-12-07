
import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  initializeAuth,
  connectAuthEmulator,
} from 'firebase/auth';

// Firebase's React Native runtime exports this function,
// but its standard TypeScript declarations omit it.
// @ts-expect-error Firebase React Native export is missing from the public type declarations.
import { getReactNativePersistence } from 'firebase/auth';

import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  getFirestore,
  connectFirestoreEmulator,
} from 'firebase/firestore';
import { Platform } from 'react-native';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase only once.
const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

// Initialize Firebase Authentication for each platform.
function initializeFirebaseAuth() {
  if (Platform.OS === 'web') {
    return getAuth(app);
  }

  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    // Reuse Auth if it was already initialized.
    return getAuth(app);
  }
}

export const auth = initializeFirebaseAuth();
export const db = getFirestore(app);

// Connect to local Firebase emulators only when explicitly enabled.
const useFirebaseEmulators =
  process.env.EXPO_PUBLIC_USE_FIREBASE_EMULATORS === 'true';

if (__DEV__ && useFirebaseEmulators) {
  const emulatorHost = Platform.OS === 'web'
    ? '127.0.0.1'
    : '10.0.2.2';

  connectAuthEmulator(
    auth,
    `http://${emulatorHost}:9099`,
    { disableWarnings: true }
  );

  connectFirestoreEmulator(db, emulatorHost, 8080);
}

export default app;

