"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, MapPin } from "lucide-react";
import { cn, formatPrice, timeAgo } from "@/lib/utils";
import {
  categoryLabels,
  qualityLabels,
  sellerTypeLabels,
  unitLabels,
  type Listing,
} from "@/lib/sample-data";

export function ListingCard({ listing }: { listing: Listing }) {
  const [liked, setLiked] = useState(false);
  const unit = unitLabels[listing.unit] || listing.unit;

  return (
    <Link
      href={`/listing/${listing.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-emerald-50 to-amber-50">
        <div className="flex h-full flex-col items-center justify-center px-4 text-center">
          <p className="text-sm font-semibold text-primary-800">
            {categoryLabels[listing.category] || listing.category}
          </p>
          <p className="mt-1 text-xs text-emerald-800/80">
            {listing.quantity} {unit}
          </p>
        </div>
        <button
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            setLiked(!liked);
          }}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm"
          aria-label={liked ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          <Heart
            className={cn(
              "h-4 w-4",
              liked ? "fill-red-500 text-red-500" : "text-gray-600"
            )}
          />
        </button>
        <div className="absolute bottom-3 left-3 rounded-lg bg-white/95 px-2.5 py-1 text-sm font-bold text-gray-900 shadow-sm">
          {formatPrice(listing.price, listing.currency)}
          <span className="font-medium text-gray-500"> / {unit}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex flex-wrap gap-1.5">
          <span className="rounded-md bg-primary-50 px-2 py-0.5 text-xs font-medium text-primary-800">
            {sellerTypeLabels[listing.sellerType] || listing.sellerType}
          </span>
          <span className="rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800">
            {qualityLabels[listing.condition] || listing.condition}
          </span>
        </div>
        <h3 className="line-clamp-2 text-sm font-semibold text-gray-900 group-hover:text-primary-700">
          {listing.title}
        </h3>
        <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
          <MapPin className="h-3 w-3 shrink-0" />
          <span className="truncate">
            {listing.city}, {listing.province}
          </span>
        </div>
        <p className="mt-2 text-xs text-gray-400">{timeAgo(listing.createdAt)}</p>
      </div>
    </Link>
  );
}
