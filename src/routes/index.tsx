import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/market/shell";
import { BROWSE, CategoryIcon, ListingCard } from "@/components/market/cards";
import { LISTINGS, filterListings, type SearchFilters } from "@/lib/market/data";
import { useMarket } from "@/lib/market/store";

export const Route = createFileRoute("/")({ component: Home });

function searchFor(partial: Partial<SearchFilters>): SearchFilters {
  return { q: "", cat: "", prov: "", max: "", etat: "", qui: "", tri: "recent", ...partial };
}

function Home() {
  const mine = useMarket((s) => s.mine);
  const hidden = useMarket((s) => s.hidden);
  const all = [...mine, ...LISTINGS].filter((l) => !hidden.includes(l.id));
  const fresh = filterListings(all, searchFor({}));
  const kinshasa = all.filter((l) => l.province === "Kinshasa").length;

  return (
    <AppShell>
      <section className="mt-4 rounded-2xl bg-primary px-4 py-5 text-on-primary sm:px-6">
        <p className="text-xs font-semibold tracking-wide text-sun uppercase">Fait pour tout le Congo</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">Vendez. Achetez. Entre Congolais.</h1>
        <p className="mt-1 text-sm text-soft">Gratuit, en moins d'une minute.</p>
        <p className="mt-3 text-sm">
          {kinshasa >= 1 ? `${kinshasa} annonces à Kinshasa` : "Soyez parmi les premiers à publier à Kinshasa."}
        </p>
        <Link
          to="/publier"
          search={{ id: "" }}
          className="mt-4 inline-flex h-12 items-center rounded-xl bg-price px-4 text-sm font-semibold text-on-primary"
        >
          Déposer une annonce
        </Link>
      </section>

      <section className="mt-6">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-base font-semibold">Parcourir</h2>
          <Link to="/recherche" search={searchFor({})} className="text-sm font-medium text-primary">
            Tout voir
          </Link>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {BROWSE.map((cat) => (
            <Link
              key={cat.id}
              to="/recherche"
              search={searchFor({ cat: cat.id })}
              className="flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-2xl border border-line bg-paper px-1 py-2 text-center"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-soft text-primary">
                <CategoryIcon id={cat.id} className="size-4" />
              </span>
              <span className="text-xs font-medium leading-tight">{cat.short}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Annonces récentes</h2>
        <p className="mt-0.5 text-sm text-muted">{fresh.length} annonces · particuliers et professionnels</p>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {fresh.map((listing) => (
            <li key={listing.id}>
              <ListingCard listing={listing} />
            </li>
          ))}
        </ul>
      </section>
    </AppShell>
  );
}
