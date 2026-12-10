import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/market/shell";
import { BROWSE, CategoryPlate, ListingCard } from "@/components/market/cards";
import { LISTINGS, filterListings, type SearchFilters } from "@/lib/market/data";
import { useMarket } from "@/lib/market/store";
import { useI18n, type Key } from "@/lib/market/i18n";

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
  const { tr } = useI18n();

  return (
    <AppShell>
      <section className="mt-4 rounded-2xl bg-primary px-4 py-5 text-on-primary sm:px-6">
        <p className="text-xs font-semibold tracking-wide text-sun uppercase">{tr("heroKicker")}</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">{tr("heroTitle")}</h1>
        <p className="mt-1 text-sm text-soft">{tr("heroSub")}</p>
        <p className="mt-3 text-sm">
          {kinshasa >= 1 ? `${kinshasa} ${tr("adsKin")}` : tr("beFirst")}
        </p>
        <Link
          to="/publier"
          search={{ id: "" }}
          className="mt-4 inline-flex h-12 items-center rounded-xl bg-price px-4 text-sm font-semibold text-on-primary"
        >
          {tr("postAd")}
        </Link>
      </section>

      <section className="mt-6">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-base font-semibold">{tr("browse")}</h2>
          <Link to="/recherche" search={searchFor({})} className="text-sm font-medium text-primary">
            {tr("seeAll")}
          </Link>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {BROWSE.map((cat) => (
            <Link
              key={cat.id}
              to="/recherche"
              search={searchFor({ cat: cat.id })}
              className="block"
            >
              <CategoryPlate id={cat.id} label={tr(`cat_${cat.id}` as Key)} />
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">{tr("recent")}</h2>
        <p className="mt-0.5 text-sm text-muted">
          {fresh.length} {tr("ads")} · {tr("people")}
        </p>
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
