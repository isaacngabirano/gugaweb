"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, getFirestore } from "firebase/firestore";
import { initializeApp, getApps, getApp } from "firebase/app";

export default function DebugPage() {
  const [log, setLog] = useState<string[]>(["Starting debug..."]);
  const [docs, setDocs] = useState<Record<string, unknown>[]>([]);

  const addLog = (msg: string) => setLog((prev) => [...prev, msg]);

  useEffect(() => {
    async function run() {
      try {
        // Check env vars
        const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
        const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
        addLog(`Project ID: ${projectId ?? "MISSING"}`);
        addLog(`API Key present: ${apiKey ? "YES" : "MISSING"}`);

        if (!projectId || !apiKey) {
          addLog("ERROR: Firebase env vars not found. Check your .env.local file.");
          return;
        }

        // Init Firebase
        const firebaseConfig = {
          apiKey,
          authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
          projectId,
          storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
          messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
          appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
        };

        const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
        addLog("Firebase app initialized OK");

        const db = getFirestore(app);
        addLog("Firestore instance created OK");

        // Try fetching the 'movie' collection
        addLog("Fetching 'movie' collection...");
        const snap = await getDocs(collection(db, "movie"));
        addLog(`Got ${snap.size} documents from 'movie' collection`);

        if (snap.size === 0) {
          addLog("Collection is empty OR the collection name is wrong.");
          addLog("Double-check your Firestore collection is named exactly 'movie' (lowercase, singular).");
        }

        const results = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setDocs(results);

        // Also try 'movies' (plural) in case name differs
        addLog("Also trying 'movies' (plural)...");
        const snap2 = await getDocs(collection(db, "movies"));
        addLog(`'movies' collection has ${snap2.size} documents`);

      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        addLog(`ERROR: ${message}`);
        if (message.includes("permission-denied")) {
          addLog("→ Firestore rules are blocking reads. Set: allow read: if true; on the movie collection.");
        }
        if (message.includes("not-found")) {
          addLog("→ The collection or database was not found. Check your projectId.");
        }
      }
    }

    run();
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 font-mono">
      <h1 className="text-2xl font-bold text-gold mb-4">Firestore Debug</h1>

      <div className="bg-surface rounded-lg p-4 mb-6 space-y-1">
        {log.map((line, i) => (
          <div key={i} className={`text-sm ${line.startsWith("ERROR") ? "text-red-400" : line.startsWith("→") ? "text-yellow-400" : "text-paper"}`}>
            {line}
          </div>
        ))}
      </div>

      {docs.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-paper mb-3">Documents found ({docs.length})</h2>
          <div className="space-y-3">
            {docs.map((doc, i) => (
              <div key={i} className="bg-surface-raised rounded p-3 text-xs text-paper overflow-x-auto">
                <pre>{JSON.stringify(doc, null, 2)}</pre>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
