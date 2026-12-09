"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { ListingCard } from "@/components/listings/listing-card";
import { CategoryBar } from "@/components/layout/category-bar";
import { categoryLabels, sampleListings, type Listing } from "@/lib/sample-data";

const categories = [
  { value: "all", label: "Toutes les catégories" },
  ...Object.entries(categoryLabels).map(([value, label]) => ({ value, label })),
];

const conditions = [
  { value: "all", label: "Tout état" },
  { value: "new", label: "Neuf" },
  { value: "good", label: "Bon état" },
  { value: "fair", label: "Satisfaisant" },
  { value: "for_parts", label: "Pour pièces" },
  { value: "offer", label: "Offre" },
];

const cities = [
  { value: "all", label: "Toutes les villes" },
  { value: "Kinshasa", label: "Kinshasa" },
  { value: "Lubumbashi", label: "Lubumbashi" },
  { value: "Kisangani", label: "Kisangani" },
  { value: "Bukavu", label: "Bukavu" },
  { value: "Goma", label: "Goma" },
  { value: "Kikwit", label: "Kikwit" },
  { value: "Mbanza-Ngungu", label: "Mbanza-Ngungu" },
  { value: "Boma", label: "Boma" },
];

const sortOptions = [
  { value: "newest", label: "Plus récentes" },
  { value: "price_asc", label: "Prix croissant" },
  { value: "price_desc", label: "Prix décroissant" },
];

export default function ExplorePage() {
  const searchParams = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedCondition, setSelectedCondition] = useState("all");
  const [selectedCity, setSelectedCity] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [searchQuery, setSearchQuery] = useState("");
  const [listings, setListings] = useState<Listing[]>(sampleListings);

  useEffect(() => {
    const category = searchParams.get("category");
    const city = searchParams.get("city");
    const q = searchParams.get("q");
    if (category) setSelectedCategory(category);
    if (city) setSelectedCity(city);
    if (q) setSearchQuery(q);
  }, [searchParams]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedCategory !== "all") params.set("category", selectedCategory);
    if (selectedCondition !== "all") params.set("condition", selectedCondition);
    if (selectedCity !== "all") params.set("city", selectedCity);
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    if (sortBy) params.set("sort", sortBy);
    const timer = setTimeout(() => {
      fetch(`/api/listings?${params.toString()}`)
        .then((response) => response.json())
        .then((data) => {
          if (Array.isArray(data.listings)) setListings(data.listings);
        })
        .catch(() => setListings(sampleListings));
    }, 150);
    return () => clearTimeout(timer);
  }, [selectedCategory, selectedCondition, selectedCity, searchQuery, sortBy]);

  const filteredListings = listings;

  return (
    <div className="bg-canvas">
      <CategoryBar />
      <div className="mx-auto max-w-6xl px-3 py-5 sm:px-4 sm:py-6">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-ink">Recherche</h1>
          <p className="text-sm text-gray-500">
            {filteredListings.length} annonce
            {filteredListings.length !== 1 ? "s" : ""} · partout en RDC
          </p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
          />
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 md:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filtres
          </button>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-11 appearance-none rounded-xl border border-gray-200 bg-white pl-4 pr-10 text-sm font-medium text-gray-700 outline-none transition-colors hover:bg-gray-50 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          </div>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Filter Sidebar - Desktop */}
        <aside className="hidden w-64 shrink-0 md:block">
          <div className="sticky top-28 rounded-xl border border-line bg-white p-4">
          <FilterPanel
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedCondition={selectedCondition}
            setSelectedCondition={setSelectedCondition}
            selectedCity={selectedCity}
            setSelectedCity={setSelectedCity}
          />
          </div>
        </aside>

        {/* Mobile Filter Drawer */}
        {filtersOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setFiltersOpen(false)}
            />
            <div className="absolute bottom-0 left-0 right-0 max-h-[80vh] overflow-y-auto rounded-t-3xl bg-white p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold">Filtres</h3>
                <button
                  onClick={() => setFiltersOpen(false)}
                  className="rounded-lg p-1 hover:bg-gray-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <FilterPanel
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                selectedCondition={selectedCondition}
                setSelectedCondition={setSelectedCondition}
                selectedCity={selectedCity}
                setSelectedCity={setSelectedCity}
              />
              <button
                onClick={() => setFiltersOpen(false)}
                className="mt-6 w-full rounded-xl bg-primary-600 py-3 text-sm font-semibold text-white"
              >
                Appliquer les filtres
              </button>
            </div>
          </div>
        )}

        {/* Results Grid */}
        <div className="flex-1">
          <p className="mb-4 text-sm text-gray-500 lg:hidden">
            {filteredListings.length} résultat
            {filteredListings.length !== 1 ? "s" : ""}
          </p>

          {filteredListings.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 py-20">
              <Search className="h-12 w-12 text-gray-300" />
              <p className="mt-4 text-lg font-medium text-gray-500">
                Aucune annonce trouvée
              </p>
              <p className="mt-1 text-sm text-gray-400">
                Essayez de modifier vos filtres
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
              {filteredListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}

function FilterPanel({
  selectedCategory,
  setSelectedCategory,
  selectedCondition,
  setSelectedCondition,
  selectedCity,
  setSelectedCity,
}: {
  selectedCategory: string;
  setSelectedCategory: (v: string) => void;
  selectedCondition: string;
  setSelectedCondition: (v: string) => void;
  selectedCity: string;
  setSelectedCity: (v: string) => void;
}) {
  return (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h4 className="mb-3 text-sm font-semibold text-gray-900">Catégorie</h4>
        <div className="space-y-1">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                selectedCategory === cat.value
                  ? "bg-primary-50 font-medium text-primary-700"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Condition */}
      <div>
        <h4 className="mb-3 text-sm font-semibold text-gray-900">État</h4>
        <div className="space-y-1">
          {conditions.map((cond) => (
            <button
              key={cond.value}
              onClick={() => setSelectedCondition(cond.value)}
              className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                selectedCondition === cond.value
                  ? "bg-primary-50 font-medium text-primary-700"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {cond.label}
            </button>
          ))}
        </div>
      </div>

      {/* City */}
      <div>
        <h4 className="mb-3 text-sm font-semibold text-gray-900">Ville</h4>
        <div className="space-y-1">
          {cities.map((city) => (
            <button
              key={city.value}
              onClick={() => setSelectedCity(city.value)}
              className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                selectedCity === city.value
                  ? "bg-primary-50 font-medium text-primary-700"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {city.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
