"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, MapPin } from "lucide-react";
import { cn, formatPrice, timeAgo } from "@/lib/utils";

interface ListingCardProps {
  id: string;
  title: string;
  price: number;
  currency: string;
  images: string[];
  city: string;
  district: string;
  category: string;
  condition: string;
  createdAt: string;
}

const conditionLabels: Record<string, string> = {
  new: "Neuf",
  like_new: "Comme neuf",
  good: "Bon état",
  fair: "État correct",
};

const categoryLabels: Record<string, string> = {
  vehicles: "Véhicules",
  real_estate: "Immobilier",
  phones: "Téléphones",
  electronics: "Électronique",
  fashion: "Mode",
  services: "Services",
  furniture: "Meubles",
  other: "Autres",
};

export function ListingCard({
  id,
  title,
  price,
  currency,
  city,
  district,
  category,
  condition,
  createdAt,
}: ListingCardProps) {
  const [liked, setLiked] = useState(false);

  return (
    <Link
      href={`/listing/${id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
        <div className="flex h-full items-center justify-center text-gray-300">
          <svg
            className="h-12 w-12"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
            />
          </svg>
        </div>

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setLiked(!liked);
          }}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
          aria-label={liked ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart
            className={cn(
              "h-4 w-4 transition-colors",
              liked ? "fill-red-500 text-red-500" : "text-gray-600"
            )}
          />
        </button>

        {/* Price Badge */}
        <div className="absolute bottom-3 left-3 rounded-lg bg-white/95 px-2.5 py-1 text-sm font-bold text-gray-900 shadow-sm backdrop-blur-sm">
          {formatPrice(price, currency)}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-sm font-semibold text-gray-900 group-hover:text-primary-600">
          {title}
        </h3>

        <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
          <MapPin className="h-3 w-3" />
          <span>
            {district}, {city}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
            {categoryLabels[category] || category}
          </span>
          <span className="rounded-md bg-primary-50 px-2 py-0.5 text-xs font-medium text-primary-700">
            {conditionLabels[condition] || condition}
          </span>
        </div>

        <p className="mt-2 text-xs text-gray-400">{timeAgo(createdAt)}</p>
      </div>
    </Link>
  );
}
