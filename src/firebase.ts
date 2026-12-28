import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

/** Public web app config for the nidora-web Firebase project (identifies the app; not a secret). */
const firebaseConfig = {
  apiKey: "AIzaSyCUv_XddKMRThA_8NZcowIrNp2c_s146oE",
  authDomain: "nidora-web.firebaseapp.com",
  projectId: "nidora-web",
  storageBucket: "nidora-web.appspot.com",
  messagingSenderId: "333137468007",
  appId: "1:333137468007:web:95a29f22c95d15d4b812c2",
  measurementId: "G-JKX9RDE3D6"
};

function app(): FirebaseApp {
  return getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
}

/**
 * Google Analytics through Firebase: page views and engagement only. Started after the first
 * paint and skipped where the browser does not support it (no cookies, no gtag reachable),
 * so it never blocks or breaks the page. Firestore and Auth are not used by the site any more.
 */
export function startAnalytics(): void {
  if (import.meta.env.DEV) return; // keep local runs out of the production property
  isSupported()
    .then((ok) => { if (ok) getAnalytics(app()); })
    .catch(() => undefined);
}
