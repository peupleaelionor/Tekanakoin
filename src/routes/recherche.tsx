import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/market/shell";
import { BROWSE, CategoryIcon, CategoryPlate, ListingCard } from "@/components/market/cards";
import { PlaceMap } from "@/components/market/place-map";
import { LISTINGS, PROVINCES, filterListings, type SearchFilters } from "@/lib/market/data";
import { formatMoney } from "@/lib/market/format";
import { placeFor, placeLabel } from "@/lib/market/places";
import { useMarket } from "@/lib/market/store";
import { useI18n, type Key } from "@/lib/market/i18n";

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
  const [vue, setVue] = useState<"liste" | "carte">("liste");
  const { tr } = useI18n();
  const hint = f.cat ? tr(`hint_${f.cat}` as Key) : tr("filterHint");

  function set(partial: Partial<SearchFilters>) {
    void navigate({ to: "/recherche", search: { ...f, ...partial } });
  }

  return (
    <AppShell query={f.q}>
      <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar pb-1">
        <button type="button" onClick={() => set({ cat: "" })} className="w-[4.6rem] shrink-0">
          <span
            className={`flex min-h-20 w-full flex-col items-center justify-center gap-1.5 rounded-2xl border bg-paper px-1 py-2 text-center ${
              f.cat === "" ? "border-primary" : "border-line"
            }`}
          >
            <span
              className={`flex size-8 items-center justify-center rounded-full text-[10px] font-bold ${
                f.cat === "" ? "bg-primary text-on-primary" : "bg-soft text-primary"
              }`}
            >
              {tr("allShort")}
            </span>
            <span className={`text-xs font-medium leading-tight ${f.cat === "" ? "text-primary" : "text-ink"}`}>{tr("all")}</span>
          </span>
        </button>
        {BROWSE.map((cat) => (
          <button key={cat.id} type="button" onClick={() => set({ cat: cat.id })} className="w-[4.6rem] shrink-0">
            <CategoryPlate id={cat.id} label={tr(`cat_${cat.id}` as Key)} active={f.cat === cat.id} />
          </button>
        ))}
      </div>

      <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar">
        {MAXES.map((m) => (
          <button
            key={m.id || "all"}
            type="button"
            onClick={() => set({ max: m.id })}
            className={`h-10 shrink-0 rounded-full px-3 text-sm font-semibold ${f.max === m.id ? "bg-primary text-on-primary" : "bg-paper text-ink ring-1 ring-line"}`}
          >
            {m.id === "" ? tr("anyPrice") : m.label}
          </button>
        ))}
      </div>
      <div className="mt-2 flex gap-2 overflow-x-auto no-scrollbar">
        {(
          [
            ["", "anyState"],
            ["Neuf", "stateNew"],
            ["Comme neuf", "stateLike"],
            ["Bon état", "stateGood"],
            ["À réviser", "stateFix"],
          ] as const
        ).map(([id, key]) => (
          <button
            key={id || "all"}
            type="button"
            onClick={() => set({ etat: id })}
            className={`h-10 shrink-0 rounded-full px-3 text-sm font-semibold ${f.etat === id ? "bg-primary text-on-primary" : "bg-paper text-ink ring-1 ring-line"}`}
          >
            {tr(key)}
          </button>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <select
          aria-label={tr("province")}
          value={f.prov}
          onChange={(e) => set({ prov: e.target.value })}
          className="h-11 rounded-xl border border-line bg-paper px-3 text-sm font-semibold"
        >
          <option value="">{tr("allDrc")}</option>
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
          <option value="recent">{tr("newest")}</option>
          <option value="prix-asc">{tr("priceAsc")}</option>
          <option value="prix-desc">{tr("priceDesc")}</option>
        </select>
      </div>
      <div className="mt-2 flex gap-2">
        {(
          [
            ["", "allSellers"],
            ["particulier", "individual"],
            ["professionnel", "pro"],
          ] as const
        ).map(([id, key]) => (
          <button
            key={id || "all"}
            type="button"
            onClick={() => set({ qui: id })}
            className={`h-10 flex-1 rounded-full text-sm font-semibold ${f.qui === id ? "bg-soft text-primary" : "bg-paper text-ink ring-1 ring-line"}`}
          >
            {tr(key)}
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
            className="h-10 shrink-0 rounded-full bg-primary px-4 text-sm font-semibold text-on-primary"
          >
            {tr("clear")}
          </button>
        ) : null}
      </div>

      <p className="mt-4 text-sm text-muted">{hint}</p>
      <div className="mt-4 flex items-end justify-between gap-3">
        <h1 className="text-xl font-semibold">
          {hits.length} {tr("ads")}
          {f.q ? ` ${tr("forQuery")} « ${f.q} »` : ""}
        </h1>
        {hits.length > 0 ? (
          <div className="flex rounded-full border border-line bg-paper p-1 text-sm font-semibold">
            <button
              type="button"
              onClick={() => setVue("liste")}
              className={`h-9 rounded-full px-3 ${vue === "liste" ? "bg-primary text-on-primary" : "text-ink"}`}
            >
              {tr("list")}
            </button>
            <button
              type="button"
              onClick={() => setVue("carte")}
              className={`h-9 rounded-full px-3 ${vue === "carte" ? "bg-primary text-on-primary" : "text-ink"}`}
            >
              {tr("map")}
            </button>
          </div>
        ) : null}
      </div>

      {hits.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-line bg-paper p-6">
          {f.cat ? (
            <span className="mb-3 flex size-12 items-center justify-center rounded-full bg-soft text-primary">
              <CategoryIcon id={f.cat} className="size-6" />
            </span>
          ) : null}
          <p className="font-display text-lg font-semibold">
            {f.cat ? `${tr("nothingIn")} ${tr(`cat_${f.cat}` as Key)}` : tr("nothing")}
          </p>
            <p className="mt-2 text-sm text-muted">{tr("emptyHint")}</p>
            <Link
              to="/publier"
              search={{ id: "" }}
              className="mt-4 inline-flex h-12 items-center rounded-xl bg-price px-5 font-semibold text-on-primary"
            >
              {tr("postAd")}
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
