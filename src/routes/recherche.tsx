import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/market/shell";
import { ListingCard } from "@/components/market/cards";
import { CATEGORIES, LISTINGS, PROVINCES, categoryChecks, categoryHint, filterListings, type SearchFilters } from "@/lib/market/data";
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
      <h1 className="mt-1 text-xl font-semibold">
        {hits.length} annonce{hits.length > 1 ? "s" : ""}
        {f.q ? ` pour « ${f.q} »` : ""}
      </h1>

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
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {hits.map((l) => (
            <li key={l.id}>
              <ListingCard listing={l} />
            </li>
          ))}
        </ul>
      )}
    </AppShell>
  );
}
