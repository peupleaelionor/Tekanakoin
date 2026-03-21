"use client";

import { WifiOff, RefreshCw } from "lucide-react";

export default function OfflinePage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gray-100">
        <WifiOff className="h-10 w-10 text-gray-400" />
      </div>
      <h1 className="mt-6 text-2xl font-bold text-gray-900">
        Vous êtes hors ligne
      </h1>
      <p className="mt-2 max-w-md text-sm text-gray-500">
        Vérifiez votre connexion internet et réessayez. SOZANDO nécessite une
        connexion pour fonctionner.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="mt-8 inline-flex h-11 items-center gap-2 rounded-xl bg-primary-600 px-6 text-sm font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700"
      >
        <RefreshCw className="h-4 w-4" />
        Réessayer
      </button>
    </div>
  );
}
