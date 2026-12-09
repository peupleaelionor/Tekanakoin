"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, MapPin } from "lucide-react";
import { cn, formatPrice, timeAgo } from "@/lib/utils";
import {
  categoryLabels,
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
      className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[4/3] bg-[#F7F8FA]">
        {listing.images[0]?.startsWith("http") ? (
          <img
            src={listing.images[0]}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[linear-gradient(145deg,#E8F1FA_0%,#fff_55%,#FFF4EC_100%)] px-3 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-primary-600">
              {categoryLabels[listing.category] || listing.category}
            </p>
            <p className="mt-1 text-sm font-medium text-ink">
              {listing.quantity} {unit}
            </p>
          </div>
        )}
        {badge ? (
          <span className="absolute left-2 top-2 rounded bg-highlight px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink">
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
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm"
          aria-label={liked ? "Retirer des favoris" : "Favori"}
        >
          <Heart
            className={cn(
              "h-4 w-4",
              liked ? "fill-price text-price" : "text-ink"
            )}
          />
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <h3 className="line-clamp-2 text-sm font-medium leading-snug text-ink group-hover:underline">
          {listing.title}
        </h3>
        <p className="text-lg font-bold leading-none text-price">
          {formatPrice(listing.price, listing.currency)}
          {unit !== "annonce" ? (
            <span className="ml-1 text-xs font-medium text-gray-500">/ {unit}</span>
          ) : null}
        </p>
        <p className="mt-auto flex items-center gap-1 pt-1 text-xs text-gray-500">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{listing.city}</span>
        </p>
        <p className="text-xs text-gray-400">{timeAgo(listing.createdAt)}</p>
        <p className="sr-only">{sellerTypeLabels[listing.sellerType]}</p>
      </div>
    </Link>
  );
}
