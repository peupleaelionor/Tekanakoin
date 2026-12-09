"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Car,
  Dumbbell,
  Home,
  LayoutGrid,
  Shirt,
  Smartphone,
  Sofa,
  Wheat,
  Wrench,
} from "lucide-react";
import { CategoryBar } from "@/components/layout/category-bar";
import { ListingCard } from "@/components/listings/listing-card";
import {
  categories,
  sampleListings,
  type Listing,
} from "@/lib/sample-data";

const categoryIcons = {
  mode: Shirt,
  hightech: Smartphone,
  vehicules: Car,
  immobilier: Home,
  emploi: Briefcase,
  services: Wrench,
  maison: Sofa,
  agricole: Wheat,
  loisirs: Dumbbell,
  autres: LayoutGrid,
} as const;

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
  const kinshasa = loaded.filter((listing) => listing.city === "Kinshasa").length;

  return (
    <div className="bg-canvas">
      <CategoryBar />
      <div className="mx-auto max-w-6xl px-3 py-5 sm:px-4 sm:py-8">
        <section className="mb-6 rounded-2xl bg-primary-600 px-4 py-5 text-white sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-highlight">
            Fait pour tout le Congo
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">
            Vendez. Achetez. Entre Congolais.
          </h1>
          <p className="mt-1 text-sm text-white/80">Gratuit, en moins d'une minute.</p>
          <p className="mt-3 text-sm">
            {kinshasa >= 10
              ? `${kinshasa} annonces à Kinshasa`
              : "Soyez parmi les premiers à publier à Kinshasa."}
          </p>
          <Link
            href="/sell"
            className="mt-4 inline-flex h-12 items-center rounded-xl bg-price px-4 text-sm font-semibold text-white"
          >
            Déposer une annonce
          </Link>
        </section>
        <section>
          <div className="mb-3 flex items-end justify-between">
            <h2 className="text-base font-semibold text-ink">Parcourir</h2>
            <Link href="/explore" className="text-sm font-medium text-primary-600">
              Tout voir
            </Link>
          </div>
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-5 lg:grid-cols-10">
            {categories.map((cat) => {
              const Icon = categoryIcons[cat.id];
              return (
                <Link
                  key={cat.id}
                  href={`/explore?category=${cat.id}`}
                  className="flex min-h-[4.5rem] flex-col items-center justify-center gap-1.5 rounded-2xl border border-line bg-white px-1 py-2 text-center hover:border-primary-300"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-[11px] font-medium leading-tight text-ink sm:text-xs">
                    {({
                      mode: "Mode",
                      hightech: "High-Tech",
                      vehicules: "Véhicules",
                      immobilier: "Immo",
                      emploi: "Emploi",
                      services: "Services",
                      maison: "Maison",
                      agricole: "Agricole",
                      loisirs: "Loisirs",
                      autres: "Autres",
                    } as Record<string, string>)[cat.id]}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-xl font-semibold text-ink">Annonces récentes</h1>
              <p className="mt-0.5 text-sm text-gray-500">
                {listings.length} annonces · particuliers et professionnels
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
