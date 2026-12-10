import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/market/shell";
import { BROWSE, ListingCard } from "@/components/market/cards";
import { PlaceMap } from "@/components/market/place-map";
import { LISTINGS, PROVINCES, categoryHint, filterListings, type SearchFilters } from "@/lib/market/data";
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
      <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => set({ cat: "" })}
          className={`flex w-16 shrink-0 flex-col items-center gap-1 ${f.cat === "" ? "opacity-100" : "opacity-70"}`}
        >
          <span className={`flex aspect-square w-full items-center justify-center rounded-2xl text-xs font-bold ${f.cat === "" ? "bg-primary text-on-primary" : "bg-paper text-ink ring-1 ring-line"}`}>
            Tout
          </span>
          <span className="text-xs font-semibold">Toutes</span>
        </button>
        {BROWSE.map((cat) => {
          const on = f.cat === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => set({ cat: cat.id })}
              className="flex w-16 shrink-0 flex-col items-center gap-1"
            >
              <img
                src={cat.cover}
                alt=""
                className={`aspect-square w-full rounded-2xl object-cover ${on ? "ring-2 ring-primary" : "ring-1 ring-line"}`}
              />
              <span className={`text-xs font-semibold leading-tight ${on ? "text-primary" : "text-ink"}`}>{cat.short}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar">
        {MAXES.map((m) => (
          <button
            key={m.id || "all"}
            type="button"
            onClick={() => set({ max: m.id })}
            className={`h-10 shrink-0 rounded-full px-3 text-sm font-semibold ${f.max === m.id ? "bg-primary text-on-primary" : "bg-paper text-ink ring-1 ring-line"}`}
          >
            {m.label}
          </button>
        ))}
      </div>
      <div className="mt-2 flex gap-2 overflow-x-auto no-scrollbar">
        {(
          [
            ["", "Tout état"],
            ["Neuf", "Neuf"],
            ["Comme neuf", "Comme neuf"],
            ["Bon état", "Bon état"],
            ["À réviser", "À réviser"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={label}
            type="button"
            onClick={() => set({ etat: id })}
            className={`h-10 shrink-0 rounded-full px-3 text-sm font-semibold ${f.etat === id ? "bg-ink text-on-primary" : "bg-paper text-ink ring-1 ring-line"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <select
          aria-label="Province"
          value={f.prov}
          onChange={(e) => set({ prov: e.target.value })}
          className="h-11 rounded-xl border border-line bg-paper px-3 text-sm font-semibold"
        >
          <option value="">Toute la RDC</option>
          {PROVINCES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <select
          aria-label="Tri"
          value={f.tri}
          onChange={(e) => set({ tri: e.target.value })}
          className="h-11 rounded-xl border border-line bg-paper px-3 text-sm font-semibold"
        >
          <option value="recent">Plus récentes</option>
          <option value="prix-asc">Prix croissant</option>
          <option value="prix-desc">Prix décroissant</option>
        </select>
      </div>
      <div className="mt-2 flex gap-2">
        {(
          [
            ["", "Tous"],
            ["particulier", "Particulier"],
            ["professionnel", "Pro"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={label}
            type="button"
            onClick={() => set({ qui: id })}
            className={`h-10 flex-1 rounded-full text-sm font-semibold ${f.qui === id ? "bg-soft text-primary" : "bg-paper text-ink ring-1 ring-line"}`}
          >
            {label}
          </button>
        ))}
        {f.q || f.cat || f.prov || f.max || f.etat || f.qui || (f.tri && f.tri !== "recent") ? (
          <button
            type="button"
            onClick={() =>
              void navigate({
                to: "/recherche",
                search: { q: "", cat: "", prov: "", max: "", etat: "", qui: "", tri: "recent" },
              })
            }
            className="h-10 shrink-0 rounded-full bg-ink px-4 text-sm font-semibold text-on-primary"
          >
            Effacer
          </button>
        ) : null}
      </div>

      <p className="mt-4 text-sm text-muted">{hint}</p>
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
        <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-paper">
          {f.cat ? (
            <img
              src={BROWSE.find((c) => c.id === f.cat)?.cover}
              alt=""
              className="h-40 w-full object-cover"
            />
          ) : null}
          <div className="p-5">
            <p className="font-display text-lg font-semibold">
              {f.cat ? `Rien pour l’instant en ${BROWSE.find((c) => c.id === f.cat)?.short ?? "cette rubrique"}` : "Rien pour l’instant dans ce filtre."}
            </p>
            <p className="mt-2 text-sm text-muted">La première annonce de cette rubrique peut être la vôtre. Photo, prix, commune.</p>
            <Link
              to="/publier"
              search={{ id: "" }}
              className="mt-4 inline-flex h-12 items-center rounded-xl bg-price px-5 font-semibold text-on-primary"
            >
              Déposer une annonce
            </Link>
          </div>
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
