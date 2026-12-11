import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/market/shell";
import { ListingCard } from "@/components/market/cards";
import { LISTINGS, categoryLabel } from "@/lib/market/data";
import { useI18n } from "@/lib/market/i18n";
import { useMarket } from "@/lib/market/store";

const fresh = { q: "", cat: "", prov: "", max: "", etat: "", qui: "", tri: "recent" };

export const Route = createFileRoute("/favoris")({ component: FavorisPage });

function FavorisPage() {
  const saved = useMarket((s) => s.saved);
  const follows = useMarket((s) => s.follows);
  const alerts = useMarket((s) => s.alerts);
  const mine = useMarket((s) => s.mine);
  const hidden = useMarket((s) => s.hidden);
  const { tr } = useI18n();
  const [tab, setTab] = useState<"ads" | "searches" | "sellers">("ads");
  const all = [...mine, ...LISTINGS];
  const items = saved
    .map((id) => all.find((l) => l.id === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l && !hidden.includes(l.id)));
  const sellers = [...new Map(all.filter((l) => follows.includes(l.seller.id)).map((l) => [l.seller.id, l])).values()];

  return (
    <AppShell>
      <h1 className="mt-4 text-center text-xl font-semibold">{tr("favTitle")}</h1>
      <div className="mt-4 grid grid-cols-3 border-b border-line text-center text-sm font-semibold">
        {(
          [
            ["ads", "favAds"],
            ["searches", "favSearches"],
            ["sellers", "favSellers"],
          ] as const
        ).map(([id, key]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`h-11 border-b-2 ${tab === id ? "border-primary text-primary" : "border-transparent text-muted"}`}
          >
            {tr(key)}
          </button>
        ))}
      </div>

      {tab === "ads" ? (
        items.length === 0 ? (
          <Empty title={tr("favEmpty")} hint={tr("favHint")} action={tr("seeAds")} to="/" />
        ) : (
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {items.map((l) => (
              <li key={l.id}>
                <ListingCard listing={l} />
              </li>
            ))}
          </ul>
        )
      ) : null}

      {tab === "searches" ? (
        alerts.length === 0 ? (
          <Empty title={tr("favSearchEmpty")} hint={tr("favSearchHint")} action={tr("favCreate")} to="/recherche" search={fresh} />
        ) : (
          <ul className="mt-3 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
            {alerts.map((a) => (
              <li key={a.id}>
                <Link
                  to="/recherche"
                  search={{ ...fresh, q: a.q, cat: a.category, prov: a.province }}
                  className="block px-4 py-3"
                >
                  <span className="block font-semibold">{a.q || tr("all")}</span>
                  <span className="text-sm text-muted">
                    {[a.category ? categoryLabel(a.category) : "", a.province].filter(Boolean).join(" · ") || tr("allDrc")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )
      ) : null}

      {tab === "sellers" ? (
        sellers.length === 0 ? (
          <Empty title={tr("favSellersEmpty")} hint={tr("favSellersHint")} action={tr("seeAds")} to="/" />
        ) : (
          <ul className="mt-3 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
            {sellers.map((l) => (
              <li key={l.seller.id}>
                <Link to="/annonce/$id" params={{ id: l.id }} className="flex items-center gap-3 px-4 py-3">
                  <span className="flex size-11 items-center justify-center rounded-full bg-soft font-semibold text-primary">
                    {l.seller.name.slice(0, 1)}
                  </span>
                  <span>
                    <span className="block font-semibold">{l.seller.name}</span>
                    <span className="text-sm text-muted">
                      {l.seller.kind === "professionnel" ? tr("pro") : tr("individual")} · {l.area}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )
      ) : null}
    </AppShell>
  );
}

function Empty({
  title,
  hint,
  action,
  to,
  search,
}: {
  title: string;
  hint: string;
  action: string;
  to: "/" | "/recherche";
  search?: typeof fresh;
}) {
  const className = "mt-8 inline-flex h-12 items-center rounded-full bg-price px-6 font-semibold text-on-primary";
  return (
    <div className="mt-10 text-center">
      <p className="text-lg font-semibold">{title}</p>
      <p className="mx-auto mt-2 max-w-xs text-sm text-muted">{hint}</p>
      {to === "/recherche" && search ? (
        <Link to="/recherche" search={search} className={className}>
          {action}
        </Link>
      ) : (
        <Link to="/" className={className}>
          {action}
        </Link>
      )}
    </div>
  );
}
