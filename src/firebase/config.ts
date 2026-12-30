// =====================================
// SILKMART FIREBASE CONFIGURATION
// =====================================

import { Platform } from "react-native";

// Firebase application initialization.
import { getApp, getApps, initializeApp } from "firebase/app";

// Firebase authentication and session persistence.
import {
  getAuth,
  initializeAuth,
  // @ts-ignore React Native export is missing from browser TypeScript declarations.
  getReactNativePersistence,
} from "firebase/auth";

// Cloud Firestore database.
import { getFirestore } from "firebase/firestore";

// Local authentication session storage.
import AsyncStorage from "@react-native-async-storage/async-storage";

// =====================================
// FIREBASE PROJECT CONFIGURATION
// =====================================

const firebaseConfig = {
  apiKey: "AIzaSyCRlBuFOwgj7mueuZAs_OgRJg1As_b-9_A",
  authDomain: "silkmart-e0f0f.firebaseapp.com",
  projectId: "silkmart-e0f0f",
  storageBucket: "silkmart-e0f0f.firebasestorage.app",
  messagingSenderId: "988440499917",
  appId: "1:988440499917:web:1f7db4f0ae11d011187b84",
  measurementId: "G-QLPBKQTTJN",
};

// =====================================
// FIREBASE APPLICATION INITIALIZATION
// =====================================

// Reuse the existing Firebase application when available.
export const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

// =====================================
// AUTHENTICATION SETUP
// =====================================

function setupAuth() {
  // Use standard Firebase authentication on web.
  if (Platform.OS === "web") {
    return getAuth(app);
  }

  try {
    // Maintain authentication sessions on mobile devices.
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch (error: unknown) {
    // Reuse authentication if it has already been initialized.
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "auth/already-initialized"
    ) {
      return getAuth(app);
    }

    throw error;
  }
}

// =====================================
// AUTHENTICATION INSTANCE
// =====================================

export const auth = setupAuth();

// =====================================
// CLOUD FIRESTORE DATABASE INSTANCE
// =====================================

export const db = getFirestore(app);