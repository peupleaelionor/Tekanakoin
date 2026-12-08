"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { CategoryBar } from "@/components/layout/category-bar";
import { ListingCard } from "@/components/listings/listing-card";
import {
  categories,
  categoryLabels,
  sampleListings,
  type Listing,
} from "@/lib/sample-data";

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <Feed />
    </Suspense>
  );
}

function Feed() {
  const [tab, setTab] = useState<"all" | "offer" | "demand">("all");
  const [loaded, setLoaded] = useState<Listing[]>(sampleListings);

  useEffect(() => {
    fetch("/api/listings")
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data.listings)) setLoaded(data.listings);
      })
      .catch(() => setLoaded(sampleListings));
  }, []);

  const listings = loaded.filter((listing) => {
    if (tab === "demand") return listing.sellerType === "buyer";
    if (tab === "offer") return listing.sellerType !== "buyer";
    return true;
  });

  return (
    <div className="bg-canvas">
      <CategoryBar />
      <div className="mx-auto max-w-6xl px-3 py-5 sm:px-4 sm:py-8">
        <section>
          <div className="mb-3 flex items-end justify-between">
            <h2 className="text-base font-semibold text-ink">Catégories</h2>
            <Link href="/explore" className="text-sm font-medium text-primary-600">
              Tout voir
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/explore?category=${cat.id}`}
                className="flex min-h-16 flex-col justify-center rounded-xl border border-line bg-white px-3 py-2.5 hover:border-primary-300"
              >
                <span className="mb-1 h-1 w-6 rounded-full bg-highlight" />
                <span className="text-sm font-medium text-ink">
                  {categoryLabels[cat.id]}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-xl font-semibold text-ink">Annonces récentes</h1>
              <p className="mt-0.5 text-sm text-gray-500">
                {listings.length} annonces · producteurs congolais
              </p>
            </div>
            <div className="inline-flex w-fit rounded-full border border-line bg-white p-1 text-sm">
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
                    tab === id ? "bg-primary-600 text-white" : "text-gray-600"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
