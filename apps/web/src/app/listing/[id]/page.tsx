import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Heart,
  Share2,
  MessageSquare,
  Star,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
} from "lucide-react";
import { categoryLabels, placeFor, qualityLabels, sellerTypeLabels, unitLabels } from "@/lib/sample-data";
import { getListing, searchListings } from "@/lib/listings-repo";
import { formatPrice, timeAgo } from "@/lib/utils";
import { ListingCard } from "@/components/listings/listing-card";
import { MobileMoneyPanel } from "@/components/payments/mobile-money-panel";

export const dynamic = "force-dynamic";

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = await getListing(id);
  if (!listing) notFound();
  const similar = await searchListings({ category: listing.category });
  const similarListings = similar.listings
    .filter((item) => item.id !== listing.id)
    .slice(0, 4);
  const unit = unitLabels[listing.unit] || listing.unit;
  const place = placeFor(listing.city);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      {/* Back Button */}
      <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-gray-500">
        <Link href="/" className="hover:underline">
          Accueil
        </Link>
        <span>/</span>
        <Link
          href={`/explore?category=${listing.category}`}
          className="hover:underline"
        >
          {categoryLabels[listing.category] || listing.category}
        </Link>
        <span>/</span>
        <span className="line-clamp-1 text-gray-800">{listing.title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left Column - Images & Details */}
        <div className="lg:col-span-2">
          {/* Image Gallery */}
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-[linear-gradient(145deg,#E8F1FA,#fff_50%,#FFF4EC)]">
            {listing.images[0]?.startsWith("http") ? (
              <img src={listing.images[0]} alt="" className="h-full w-full object-cover" />
            ) : (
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
            )}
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
          <div className="mt-3 flex gap-2 overflow-x-auto">
            {(listing.images.length ? listing.images : [""]).slice(0, 4).map((src, i) => (
              <div
                key={src || i}
                className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-canvas ${
                  i === 0 ? "ring-2 ring-primary-600 ring-offset-2" : "border border-line"
                }`}
              >
                {src.startsWith("http") ? (
                  <img src={src} alt="" className="h-full w-full object-cover" />
                ) : null}
              </div>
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
                  {listing.isDemo ? (
                    <span className="rounded-lg bg-highlight px-2.5 py-1 text-xs font-bold text-ink">
                      Exemple
                    </span>
                  ) : null}
                  <span className="rounded-lg bg-primary-50 px-2.5 py-1 text-xs font-medium text-primary-700">
                    {sellerTypeLabels[listing.sellerType]}
                  </span>
                  <span className="rounded-lg bg-highlight/30 px-2.5 py-1 text-xs font-medium text-ink">
                    {qualityLabels[listing.condition]}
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
              {listing.district}, {listing.city} · {listing.province}
            </div>
            <p className="mt-3 text-sm text-gray-600">
              {listing.quantity} {unit} disponibles
            </p>

            <p className="mt-5 text-3xl font-bold text-price">
              {formatPrice(listing.price, listing.currency)}
              <span className="text-base font-medium text-gray-500"> / {unit}</span>
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-gray-900">Lieu</h2>
            <p className="mt-1 text-sm text-gray-500">
              {listing.district ? `${listing.district}, ` : ""}
              {listing.city}, {listing.province}. Le point indique la ville, pas l'adresse.
            </p>
            {place ? (
              <iframe
                title="Carte approximative"
                className="mt-4 h-48 w-full rounded-xl border border-line"
                loading="lazy"
                referrerPolicy="no-referrer"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${place.lng - 0.18}%2C${place.lat - 0.12}%2C${place.lng + 0.18}%2C${place.lat + 0.12}&layer=mapnik&marker=${place.lat}%2C${place.lng}`}
              />
            ) : null}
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
            {listing.isDemo ? null : (
            <MobileMoneyPanel
              amount={listing.price}
              currency={listing.currency}
              listingId={listing.id}
              quantity={listing.quantity}
              unitLabel={unit}
            />
            )}
            {listing.isDemo ? (
              <button
                type="button"
                disabled
                className="flex h-12 w-full cursor-not-allowed items-center justify-center rounded-xl bg-gray-200 text-sm font-semibold text-gray-500"
              >
                Annonce d'exemple
              </button>
            ) : (
              <a
                href="/messages"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary-600 text-sm font-semibold text-white"
              >
                <MessageSquare className="h-4 w-4" />
                Contacter {sellerTypeLabels[listing.sellerType].toLowerCase()}
              </a>
            )}

            {/* Seller Card */}
            {listing.seller && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="text-sm font-semibold text-gray-900">
                  {sellerTypeLabels[listing.sellerType]}
                </h3>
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
                <li>• Payez sur place, après avoir vu le bien</li>
                <li>• Ne versez jamais d'acompte à un inconnu</li>
                <li>• Rendez-vous dans un lieu public, de jour</li>
                <li>• Ne partagez jamais votre code PIN</li>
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
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
