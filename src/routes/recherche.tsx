import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/market/shell";
import { ListingCard } from "@/components/market/cards";
import { PlaceMap } from "@/components/market/place-map";
import { CATEGORIES, LISTINGS, PROVINCES, categoryChecks, categoryHint, filterListings, type SearchFilters } from "@/lib/market/data";
import { formatMoney } from "@/lib/market/format";
import { placeFor, placeLabel } from "@/lib/market/places";
import { useMarket } from "@/lib/market/store";

function str(v: unknown) {
  return typeof v === "string" ? v : "";
}

export const Route = createFileRoute("/recherche")({
  validateSearch: (search: Record<string, unknown>): SearchFilters => ({
    q: str(search.q),
    cat: str(search.cat),
    prov: str(search.prov),
    max: str(search.max),
    etat: str(search.etat),
    qui: str(search.qui),
    tri: str(search.tri) || "recent",
  }),
  component: RecherchePage,
});

const MAXES = [
  { id: "", label: "Tout prix" },
  { id: "30", label: "≤ 30 $" },
  { id: "150", label: "≤ 150 $" },
  { id: "2000", label: "≤ 2 000 $" },
  { id: "10000", label: "≤ 10 000 $" },
];

function RecherchePage() {
  const f = Route.useSearch();
  const navigate = useNavigate();
  const mine = useMarket((s) => s.mine);
  const hidden = useMarket((s) => s.hidden);
  const all = [...mine, ...LISTINGS].filter((l) => !hidden.includes(l.id));
  const hits = filterListings(all, f);
  const hint = f.cat ? categoryHint(f.cat) : "26 provinces. Le filtre suit la commune, pas une distance inventée.";
  const [vue, setVue] = useState<"liste" | "carte">("liste");

  function set(partial: Partial<SearchFilters>) {
    void navigate({ to: "/recherche", search: { ...f, ...partial } });
  }

  return (
    <AppShell query={f.q}>
      <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar">
        <select
          aria-label="Catégorie"
          value={f.cat}
          onChange={(e) => set({ cat: e.target.value })}
          className="h-11 rounded-full border border-line bg-paper px-3 text-sm font-semibold"
        >
          <option value="">Toutes</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
        <select
          aria-label="Province"
          value={f.prov}
          onChange={(e) => set({ prov: e.target.value })}
          className="h-11 rounded-full border border-line bg-paper px-3 text-sm font-semibold"
        >
          <option value="">RDC entière</option>
          {PROVINCES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <select
          aria-label="Prix maximum"
          value={f.max}
          onChange={(e) => set({ max: e.target.value })}
          className="h-11 rounded-full border border-line bg-paper px-3 text-sm font-semibold"
        >
          {MAXES.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>
        <select
          aria-label="État"
          value={f.etat}
          onChange={(e) => set({ etat: e.target.value })}
          className="h-11 rounded-full border border-line bg-paper px-3 text-sm font-semibold"
        >
          <option value="">Tout état</option>
          {["Neuf", "Comme neuf", "Bon état", "À réviser"].map((e) => (
            <option key={e}>{e}</option>
          ))}
        </select>
        <select
          aria-label="Vendeur"
          value={f.qui}
          onChange={(e) => set({ qui: e.target.value })}
          className="h-11 rounded-full border border-line bg-paper px-3 text-sm font-semibold"
        >
          <option value="">Tous</option>
          <option value="particulier">Particulier</option>
          <option value="professionnel">Professionnel</option>
        </select>
        <select
          aria-label="Tri"
          value={f.tri}
          onChange={(e) => set({ tri: e.target.value })}
          className="h-11 rounded-full border border-line bg-paper px-3 text-sm font-semibold"
        >
          <option value="recent">Plus récentes</option>
          <option value="prix-asc">Prix croissant</option>
          <option value="prix-desc">Prix décroissant</option>
        </select>
        {f.q || f.cat || f.prov || f.max || f.etat || f.qui || (f.tri && f.tri !== "recent") ? (
          <button
            type="button"
            onClick={() =>
              void navigate({
                to: "/recherche",
                search: { q: "", cat: "", prov: "", max: "", etat: "", qui: "", tri: "recent" },
              })
            }
            className="h-11 shrink-0 rounded-full bg-ink px-4 text-sm font-semibold text-on-primary"
          >
            Effacer
          </button>
        ) : null}
      </div>

      <p className="mt-4 text-sm text-muted">{hint}</p>
      {f.cat ? (
        <ul className="mt-3 space-y-1 rounded-2xl border border-line bg-soft p-4 text-sm">
          {categoryChecks(f.cat).map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      ) : null}
      <div className="mt-4 flex items-end justify-between gap-3">
        <h1 className="text-xl font-semibold">
          {hits.length} annonce{hits.length > 1 ? "s" : ""}
          {f.q ? ` pour « ${f.q} »` : ""}
        </h1>
        {hits.length > 0 ? (
          <div className="flex rounded-full border border-line bg-paper p-1 text-sm font-semibold">
            <button
              type="button"
              onClick={() => setVue("liste")}
              className={`h-9 rounded-full px-3 ${vue === "liste" ? "bg-primary text-on-primary" : "text-ink"}`}
            >
              Liste
            </button>
            <button
              type="button"
              onClick={() => setVue("carte")}
              className={`h-9 rounded-full px-3 ${vue === "carte" ? "bg-primary text-on-primary" : "text-ink"}`}
            >
              Carte
            </button>
          </div>
        ) : null}
      </div>

      {hits.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-line bg-paper p-6">
          <p className="font-display text-lg font-semibold">Rien pour l’instant dans ce filtre.</p>
          <p className="mt-2 text-sm text-muted">
            Sur Facebook, une catégorie vide renvoie vers le fil d’à côté. Ici, la première annonce
            est la vôtre : photo, prix clair, commune.
          </p>
          <Link
            to="/publier"
            search={{ id: "" }}
            className="mt-4 inline-flex h-12 items-center rounded-xl bg-primary px-5 font-semibold text-on-primary"
          >
            Déposer une annonce
          </Link>
        </div>
      ) : (
        <>
          {vue === "carte" ? (
            <div className="mt-4">
              <PlaceMap
                className="h-96"
                onPick={(id) => void navigate({ to: "/annonce/$id", params: { id } })}
                pins={hits.map((listing) => {
                  const spot = placeFor(listing);
                  return {
                    id: listing.id,
                    lat: spot.lat,
                    lng: spot.lng,
                    zoom: spot.zoom,
                    title: listing.title,
                    subtitle:
                      listing.price == null
                        ? placeLabel(listing)
                        : `${formatMoney(listing.price, listing.currency)} · ${placeLabel(listing)}`,
                  };
                })}
              />
              <p className="mt-2 text-xs text-muted">Touchez un point pour ouvrir l’annonce. Le point est le quartier, pas la porte.</p>
            </div>
          ) : null}
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {hits.map((l) => (
              <li key={l.id}>
                <ListingCard listing={l} />
              </li>
            ))}
          </ul>
        </>
      )}
    </AppShell>
  );
}
