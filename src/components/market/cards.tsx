import { Link } from "@tanstack/react-router";
import {
  Briefcase,
  Car,
  Dumbbell,
  Heart,
  House,
  LayoutGrid,
  Shirt,
  Smartphone,
  Sofa,
  Wheat,
  Wrench,
} from "lucide-react";
import type { Listing } from "@/lib/market/types";
import { ago, formatMoney, formatPhone, otherMoney } from "@/lib/market/format";
import { badgeLabel, useI18n } from "@/lib/market/i18n";
import { flags } from "@/lib/market/flags";
import { tap } from "@/lib/market/theme";
import { toggleSave, useMarket } from "@/lib/market/store";

const ICONS = {
  vehicules: Car,
  hightech: Smartphone,
  maison: Sofa,
  mode: Shirt,
  loisirs: Dumbbell,
  services: Wrench,
  immobilier: House,
  emploi: Briefcase,
  agricole: Wheat,
  autres: LayoutGrid,
} as const;

/** Ordre et noms courts de l'accueil d'origine. */
export const BROWSE = [
  { id: "mode", chip: "Mode & Accessoires", short: "Mode" },
  { id: "hightech", chip: "Téléphones & High-Tech", short: "High-Tech" },
  { id: "vehicules", chip: "Véhicules", short: "Véhicules" },
  { id: "immobilier", chip: "Immobilier", short: "Immo" },
  { id: "emploi", chip: "Emploi", short: "Emploi" },
  { id: "services", chip: "Services", short: "Services" },
  { id: "maison", chip: "Maison & Mobilier", short: "Maison" },
  { id: "agricole", chip: "Agricole & Alimentation", short: "Agricole" },
  { id: "loisirs", chip: "Loisirs", short: "Loisirs" },
  { id: "autres", chip: "Autres", short: "Autres" },
] as const;

export function CategoryIcon({ id, className }: { id: string; className?: string }) {
  const Icon = ICONS[id as keyof typeof ICONS] ?? LayoutGrid;
  return <Icon className={className} strokeWidth={1.75} aria-hidden />;
}

/** Pastille de rubrique : fond papier, cercle bleu clair, icône bleue. */
export function CategoryPlate({ id, label, active = false }: { id: string; label: string; active?: boolean }) {
  return (
    <span
      className={`flex min-h-20 w-full flex-col items-center justify-center gap-1.5 rounded-2xl border bg-paper px-1 py-2 text-center ${
        active ? "border-primary" : "border-line"
      }`}
    >
      <span
        className={`flex size-8 items-center justify-center rounded-full ${
          active ? "bg-primary text-on-primary" : "bg-soft text-primary"
        }`}
      >
        <CategoryIcon id={id} className="size-4" />
      </span>
      <span className={`text-xs font-medium leading-tight ${active ? "text-primary" : "text-ink"}`}>{label}</span>
    </span>
  );
}

export function PriceBlock({
  listing,
  size = "card",
}: {
  listing: Listing;
  size?: "card" | "hero";
}) {
  const big = size === "hero" ? "text-3xl" : "text-lg";
  const { tr } = useI18n();
  if (listing.price == null) {
    return <p className={`${big} font-bold text-price`}>{tr("priceTalk")}</p>;
  }
  const other = otherMoney(listing.price, listing.currency);
  const was =
    listing.was != null && listing.was > listing.price ? (
      <p className="mb-1 text-sm font-semibold text-muted line-through">{formatMoney(listing.was, listing.currency)}</p>
    ) : null;
  return (
    <div>
      {was}
      <p className={`${big} font-bold leading-none text-price`}>
        {listing.priceNote ? (
          <>
            <span className="text-sm font-semibold text-muted">{listing.priceNote}</span>{" "}
          </>
        ) : null}
        {formatMoney(listing.price, listing.currency)}
      </p>
      {size === "card" ? (
        <p className="mt-1 text-xs font-medium text-muted">≈ {formatMoney(other.amount, other.currency)}</p>
      ) : null}
    </div>
  );
}

export function ListingCard({ listing }: { listing: Listing }) {
  const saved = useMarket((s) => s.saved.includes(listing.id));
  const { tr, lang } = useI18n();
  const badge = listing.badges[0] ? badgeLabel(lang, listing.badges[0]) : "";
  return (
    <article className="relative overflow-hidden rounded-xl border border-line bg-paper">
      <Link
        to="/annonce/$id"
        params={{ id: listing.id }}
        className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <div className="relative aspect-[4/3] bg-mist">
          {listing.photos[0] ? (
            <img
              src={listing.photos[0]}
              alt={listing.title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <span className="flex h-full items-center justify-center text-primary">
              <CategoryIcon id={listing.category} className="size-10" />
            </span>
          )}
          {badge ? (
            <span className="absolute top-2 left-2 rounded-md bg-sun px-2 py-0.5 text-xs font-bold text-ink">
              {badge}
            </span>
          ) : null}
          {listing.photos.length > 1 ? (
            <span className="absolute right-2 bottom-2 rounded-md bg-primary/85 px-1.5 py-0.5 text-xs font-medium text-on-primary">
              {listing.photos.length}
            </span>
          ) : null}
        </div>
        <div className="space-y-1 p-3">
          <PriceBlock listing={listing} />
          <h2 className="line-clamp-2 text-sm font-semibold text-ink">{listing.title}</h2>
          <p className="truncate text-xs text-muted">
            {listing.area === listing.province ? listing.area : `${listing.area} · ${listing.province}`}
          </p>
          <p className="truncate text-xs font-medium text-ink">{formatPhone(listing.seller.phone)}</p>
          <p className="text-xs text-muted" suppressHydrationWarning>
            {ago(listing.postedAt)}
            {listing.negotiable && listing.price != null ? ` · ${tr("flexible")}` : ""}
          </p>
        </div>
      </Link>
      <button
        type="button"
        aria-pressed={saved}
        aria-label={saved ? tr("unsavedFlash") : tr("keep")}
        onClick={() => {
          if (flags.haptics) tap("light");
          toggleSave(listing.id);
        }}
        className="absolute top-2 right-2 flex size-11 items-center justify-center rounded-full bg-paper/95 text-ink shadow-sm"
      >
        <Heart className={saved ? "fill-price text-price" : ""} size={18} />
      </button>
    </article>
  );
}
