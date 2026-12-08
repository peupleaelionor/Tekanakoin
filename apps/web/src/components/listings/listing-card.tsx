"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { cn, formatPrice, timeAgo } from "@/lib/utils";
import {
  sellerTypeLabels,
  unitLabels,
  type Listing,
} from "@/lib/sample-data";

export function ListingCard({ listing }: { listing: Listing }) {
  const [liked, setLiked] = useState(false);
  const unit = unitLabels[listing.unit] || listing.unit;
  const badge =
    listing.sellerType === "buyer"
      ? "Demande"
      : listing.sellerType === "cooperative"
        ? "Coop"
        : null;

  return (
    <Link
      href={`/listing/${listing.id}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white"
    >
      <div className="relative aspect-[4/3] bg-gradient-to-br from-emerald-50 to-amber-50">
        <div className="flex h-full flex-col items-center justify-center px-2 text-center">
          <p className="text-xs font-medium text-primary-800 sm:text-sm">
            {listing.quantity} {unit}
          </p>
        </div>
        {badge ? (
          <span className="absolute left-2 top-2 rounded bg-primary-700 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
            {badge}
          </span>
        ) : null}
        <button
          type="button"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            setLiked(!liked);
          }}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90"
          aria-label={liked ? "Retirer des favoris" : "Favori"}
        >
          <Heart
            className={cn(
              "h-4 w-4",
              liked ? "fill-red-500 text-red-500" : "text-gray-700"
            )}
          />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-2.5 sm:p-3">
        <p className="text-base font-bold text-gray-900">
          {formatPrice(listing.price, listing.currency)}
          <span className="text-xs font-medium text-gray-500"> / {unit}</span>
        </p>
        <h3 className="mt-1 line-clamp-2 text-sm text-gray-800 group-hover:underline">
          {listing.title}
        </h3>
        <p className="mt-2 text-xs text-gray-500">
          {listing.city}
          <span className="text-gray-300"> · </span>
          {timeAgo(listing.createdAt)}
        </p>
        <p className="mt-0.5 text-[11px] text-gray-400">
          {sellerTypeLabels[listing.sellerType]}
        </p>
      </div>
    </Link>
  );
}
