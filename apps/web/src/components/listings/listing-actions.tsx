"use client";

import { useState } from "react";
import { Heart, Share2 } from "lucide-react";

export function ListingActions({ listingId, title }: { listingId: string; title: string }) {
  const [saved, setSaved] = useState(false);
  const [shared, setShared] = useState(false);

  return (
    <div className="flex gap-2">
      <button
        type="button"
        aria-label="Enregistrer"
        onClick={() => setSaved((value) => !value)}
        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${saved ? "border-price text-price" : "border-gray-200 text-gray-500"}`}
      >
        <Heart className={`h-5 w-5 ${saved ? "fill-price" : ""}`} />
      </button>
      <button
        type="button"
        aria-label="Partager"
        onClick={async () => {
          const url = `${window.location.origin}/listing/${listingId}`;
          if (navigator.share) {
            await navigator.share({ title, url }).catch(() => undefined);
          } else {
            await navigator.clipboard.writeText(url);
          }
          setShared(true);
        }}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-500"
      >
        <Share2 className="h-5 w-5" />
      </button>
      {shared ? <span className="self-center text-xs text-gray-500">Lien copié</span> : null}
    </div>
  );
}
