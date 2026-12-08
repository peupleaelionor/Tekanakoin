"use client";

import { Suspense, useState } from "react";
import { CategoryBar } from "@/components/layout/category-bar";
import { ListingCard } from "@/components/listings/listing-card";
import { sampleListings } from "@/lib/sample-data";

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <Feed />
    </Suspense>
  );
}

function Feed() {
  const [tab, setTab] = useState<"all" | "offer" | "demand">("all");
  const listings = sampleListings.filter((listing) => {
    if (tab === "demand") return listing.sellerType === "buyer";
    if (tab === "offer") return listing.sellerType !== "buyer";
    return true;
  });

  return (
    <div className="bg-gray-50">
      <CategoryBar />
      <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-lg font-semibold text-gray-900">
              Annonces récentes
            </h1>
            <p className="text-sm text-gray-500">
              {listings.length} annonces · marketplace agricole, RDC
            </p>
          </div>
          <div className="inline-flex w-fit rounded-full bg-white p-1 text-sm shadow-sm ring-1 ring-gray-200">
            {(
              [
                ["all", "Tout"],
                ["offer", "Offres"],
                ["demand", "Demandes"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`rounded-full px-3.5 py-1.5 font-medium ${
                  tab === id
                    ? "bg-primary-700 text-white"
                    : "text-gray-600"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </div>
    </div>
  );
}
