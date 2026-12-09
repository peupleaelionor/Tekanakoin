"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, MapPin } from "lucide-react";
import { cn, formatPrice, timeAgo } from "@/lib/utils";
import {
  categoryLabels,
  unitLabels,
  type Listing,
} from "@/lib/sample-data";

export function ListingCard({ listing }: { listing: Listing }) {
  const [liked, setLiked] = useState(false);
  const [toast, setToast] = useState("");
  const unit = unitLabels[listing.unit] || listing.unit;
  const fresh = Date.now() - new Date(listing.createdAt).getTime() < 24 * 60 * 60 * 1000;
  const photo = listing.images[0];
  const role =
    listing.sellerType === "buyer"
      ? "Demande"
      : listing.sellerType === "pro" || listing.sellerType === "producer"
        ? "Pro"
        : listing.sellerType === "cooperative"
          ? "Coop"
          : "Particulier";

  return (
    <Link
      href={`/listing/${listing.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative aspect-[4/3] bg-[#F7F8FA]">
        {photo ? (
          <img
            src={photo}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[linear-gradient(145deg,#E8F1FA_0%,#fff_55%,#FFF4EC_100%)] px-3 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-primary-600">
              {categoryLabels[listing.category] || listing.category}
            </p>
          </div>
        )}
        <div className="absolute left-2 top-2 flex flex-wrap gap-1">
          {listing.isDemo ? (
            <span className="rounded bg-white/95 px-1.5 py-0.5 text-[10px] font-bold uppercase text-ink">
              Exemple
            </span>
          ) : null}
          {fresh ? (
            <span className="rounded bg-primary-600 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
              Nouveau
            </span>
          ) : null}
          {listing.urgent ? (
            <span className="rounded bg-price px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
              Urgent
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            setLiked(!liked);
            setToast(liked ? "" : "Ajouté à vos favoris");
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
        {toast ? (
          <span className="absolute bottom-2 left-2 rounded bg-ink px-2 py-1 text-[10px] font-medium text-white">
            {toast}
          </span>
        ) : null}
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
        <p className="text-xs text-gray-400">
          {timeAgo(listing.createdAt)} · {role}
        </p>
      </div>
    </Link>
  );
}
