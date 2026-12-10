import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/market/shell";
import { CategoryIcon, ListingCard } from "@/components/market/cards";
import { CATEGORIES, LISTINGS, filterListings, type SearchFilters } from "@/lib/market/data";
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
  const groups = CATEGORIES.map((c) => ({
    ...c,
    items: fresh.filter((l) => l.category === c.id),
  }));
  const filled = groups.filter((g) => g.items.length > 0);
  const open = groups.filter((g) => g.items.length === 0);

  return (
    <AppShell>
      <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map((c) => (
          <Link
            key={c.id}
            to="/recherche"
            search={searchFor({ cat: c.id })}
            className="flex h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-paper px-3 text-sm font-semibold"
          >
            <CategoryIcon id={c.id} className="size-4 text-primary" />
            {c.label}
          </Link>
        ))}
      </div>

      <div className="mt-4">
        <h1 className="text-xl font-semibold">Annonces en RDC</h1>
        <p className="text-sm text-muted">
          {fresh.length} en ligne · prix en $ et en FC · 26 provinces · commune quand elle est dite
        </p>
      </div>

      <ul className="mt-4 grid grid-cols-2 gap-2">
        <Edge title="Deux monnaies" text="Le prix dit dollar ou franc. L’autre est dessous. Plus de dollars étiquetés FC." />
        <Edge title="La commune" text="Ngaliema, Ndjili, Cité Verte. Personne n’invente « à 1 km »." />
        <Edge title="Le numéro" text="Chaque fiche affiche un +243. Sur un exemple, il habille la carte et n’ouvre pas WhatsApp." />
        <Edge title="Voir, puis payer" text="Sur place, ou mobile money une fois le bien vu. Jamais d’acompte à un inconnu." />
      </ul>

      {filled.map((g) => (
        <section key={g.id} className="mt-8">
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <h2 className="flex items-center gap-2 text-lg font-semibold">
                <CategoryIcon id={g.id} className="size-5 text-primary" />
                {g.label}
              </h2>
              <p className="mt-1 text-sm text-muted">{g.hint}</p>
            </div>
            <Link
              to="/recherche"
              search={searchFor({ cat: g.id })}
              className="shrink-0 text-sm font-semibold text-primary"
            >
              Tout
            </Link>
          </div>
          <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {g.items.map((l) => (
              <li key={l.id}>
                <ListingCard listing={l} />
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Catégories encore ouvertes</h2>
        <p className="mt-1 text-sm text-muted">
          La première annonce n’est pas noyée dans un autre fil. Déposez-la, elle reste dans sa catégorie.
        </p>
        <ul className="mt-3 grid gap-2">
          {open.map((g) => (
            <li key={g.id}>
              <Link
                to="/recherche"
                search={searchFor({ cat: g.id })}
                className="flex items-start gap-3 rounded-2xl border border-line bg-paper p-3"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-soft text-primary">
                  <CategoryIcon id={g.id} className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">{g.label}</span>
                  <span className="block text-sm text-muted">{g.hint}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </AppShell>
  );
}

function Edge({ title, text }: { title: string; text: string }) {
  return (
    <li className="rounded-2xl border border-line bg-paper p-3">
      <p className="font-display text-sm font-semibold text-primary">{title}</p>
      <p className="mt-1 text-sm">{text}</p>
    </li>
  );
}
