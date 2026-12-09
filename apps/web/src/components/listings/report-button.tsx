"use client";

import { useState } from "react";
import { Flag } from "lucide-react";

export function ReportButton({ listingId }: { listingId: string }) {
  const [done, setDone] = useState(false);

  if (done) {
    return <p className="text-xs text-gray-500">Signalement noté sur cet appareil. Merci.</p>;
  }

  return (
    <button
      type="button"
      onClick={() => {
        const key = "tekanakoin.reports";
        const previous = JSON.parse(localStorage.getItem(key) || "[]") as string[];
        localStorage.setItem(key, JSON.stringify([...new Set([...previous, listingId])]));
        setDone(true);
      }}
      className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-600"
    >
      <Flag className="h-3 w-3" />
      Signaler cette annonce
    </button>
  );
}
