import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Heart,
  Share2,
  MessageSquare,
  ShoppingBag,
  Star,
  Shield,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
} from "lucide-react";
import { sampleListings } from "@/lib/sample-data";
import { formatPrice, timeAgo } from "@/lib/utils";
import { ListingCard } from "@/components/listings/listing-card";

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

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = sampleListings.find((l) => l.id === id) || sampleListings[0];
  const similarListings = sampleListings
    .filter((l) => l.id !== listing.id && l.category === listing.category)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Back Button */}
      <Link
        href="/explore"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour aux annonces
      </Link>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left Column - Images & Details */}
        <div className="lg:col-span-2">
          {/* Image Gallery */}
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200">
            <div className="flex h-full items-center justify-center text-gray-300">
              <svg
                className="h-20 w-20"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                />
              </svg>
            </div>
            {/* Gallery Controls */}
            <button className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm hover:bg-white">
              <ChevronLeft className="h-5 w-5 text-gray-700" />
            </button>
            <button className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm hover:bg-white">
              <ChevronRight className="h-5 w-5 text-gray-700" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`h-2 rounded-full transition-all ${
                    i === 0
                      ? "w-6 bg-white"
                      : "w-2 bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Thumbnail Strip */}
          <div className="mt-4 flex gap-3 overflow-x-auto">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-20 w-20 flex-shrink-0 rounded-xl bg-gray-100 ${
                  i === 0
                    ? "ring-2 ring-primary-500 ring-offset-2"
                    : ""
                }`}
              />
            ))}
          </div>

          {/* Title & Info */}
          <div className="mt-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                  {listing.title}
                </h1>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <span className="rounded-lg bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
                    {categoryLabels[listing.category] || listing.category}
                  </span>
                  <span className="rounded-lg bg-primary-50 px-2.5 py-1 text-xs font-medium text-primary-700">
                    {conditionLabels[listing.condition] || listing.condition}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-gray-500">
                    <Clock className="h-3.5 w-3.5" />
                    {timeAgo(listing.createdAt)}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-500 transition-colors hover:bg-gray-50">
                  <Heart className="h-5 w-5" />
                </button>
                <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-500 transition-colors hover:bg-gray-50">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
              <MapPin className="h-4 w-4" />
              {listing.district}, {listing.city}
            </div>

            <p className="mt-4 text-3xl font-bold text-gray-900">
              {formatPrice(listing.price, listing.currency)}
            </p>
          </div>

          {/* Description */}
          <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-gray-900">Description</h2>
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-gray-600">
              {listing.description}
            </p>
          </div>

          {/* Report */}
          <div className="mt-4 flex justify-end">
            <button className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-600">
              <Flag className="h-3 w-3" />
              Signaler cette annonce
            </button>
          </div>
        </div>

        {/* Right Column - Seller & Actions */}
        <div className="space-y-6">
          {/* Price Card - Mobile visible, desktop sticky */}
          <div className="sticky top-24 space-y-6">
            {/* Action Buttons */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <p className="text-2xl font-bold text-gray-900">
                {formatPrice(listing.price, listing.currency)}
              </p>
              <div className="mt-5 space-y-3">
                <button className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary-600 text-sm font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700 hover:shadow-xl">
                  <MessageSquare className="h-4 w-4" />
                  Contacter le vendeur
                </button>
                <button className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent-500 text-sm font-semibold text-gray-900 shadow-lg shadow-accent-500/25 transition-all hover:bg-accent-400 hover:shadow-xl">
                  <ShoppingBag className="h-4 w-4" />
                  Acheter
                </button>
              </div>
              <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-400">
                <Shield className="h-3.5 w-3.5" />
                Transaction sécurisée par SOZANDO
              </div>
            </div>

            {/* Seller Card */}
            {listing.seller && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="text-sm font-semibold text-gray-900">Vendeur</h3>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-lg font-semibold text-primary-700">
                    {listing.seller.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">
                      {listing.seller.name}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center gap-0.5">
                        <Star className="h-3.5 w-3.5 fill-accent-400 text-accent-400" />
                        <span className="text-sm font-medium text-gray-700">
                          {listing.seller.rating}
                        </span>
                      </div>
                      <span className="text-xs text-gray-400">·</span>
                      <span className="text-xs text-gray-500">
                        Membre depuis{" "}
                        {new Date(
                          listing.seller.memberSince
                        ).toLocaleDateString("fr-FR", {
                          month: "long",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>
                </div>
                <button className="mt-4 flex h-10 w-full items-center justify-center rounded-xl border border-gray-200 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
                  Voir le profil
                </button>
              </div>
            )}

            {/* Safety Tips */}
            <div className="rounded-2xl bg-amber-50 p-5">
              <h4 className="text-sm font-semibold text-amber-800">
                Conseils de sécurité
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs text-amber-700">
                <li>• Rencontrez le vendeur dans un lieu public</li>
                <li>• Vérifiez l&apos;article avant de payer</li>
                <li>• Utilisez le paiement sécurisé SOZANDO</li>
                <li>• Ne partagez pas vos informations bancaires</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Similar Listings */}
      {similarListings.length > 0 && (
        <section className="mt-16 border-t pt-12">
          <h2 className="text-2xl font-bold text-gray-900">
            Annonces similaires
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {similarListings.map((l) => (
              <ListingCard
                key={l.id}
                id={l.id}
                title={l.title}
                price={l.price}
                currency={l.currency}
                images={l.images}
                city={l.city}
                district={l.district}
                category={l.category}
                condition={l.condition}
                createdAt={l.createdAt}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
