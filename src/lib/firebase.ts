import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDataConnect, connectDataConnectEmulator } from "firebase/data-connect";
import { connectorConfig } from "@dataconnect/generated";

const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim() || "";
const defaultAuthDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN?.trim() || "";
const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim() || "";
const storageBucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET?.trim() || "";
const messagingSenderId = process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID?.trim() || "";
const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID?.trim() || "";
const measurementId = process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID?.trim() || "";

if (!apiKey || !defaultAuthDomain || !projectId || !storageBucket || !messagingSenderId || !appId) {
  throw new Error(
    "Missing required NEXT_PUBLIC_FIREBASE_* environment variables. Configure real Firebase project credentials before building or running."
  );
}

const resolvedAuthDomain =
  typeof window !== "undefined" &&
  (window.location.hostname === "stic.web.app" ||
    window.location.hostname === "stic-a2244.web.app")
    ? window.location.hostname
    : defaultAuthDomain;

const firebaseConfig = {
  apiKey,
  authDomain: resolvedAuthDomain,
  projectId,
  storageBucket,
  messagingSenderId,
  appId,
  measurementId: measurementId || undefined,
};

export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const dataConnect = getDataConnect(app, connectorConfig);

// Connect to local Data Connect emulator on port 50001 when in dev mode
if (process.env.NODE_ENV === "development" && typeof window !== "undefined") {
  try {
    connectDataConnectEmulator(dataConnect, "localhost", 50001);
  } catch {
    // Emulator connection already established or inactive
  }
}
