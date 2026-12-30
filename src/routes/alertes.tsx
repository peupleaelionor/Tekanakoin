import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { AppShell } from "@/components/market/shell";
import { LISTINGS, POPULAR_SEARCHES, filterListings } from "@/lib/market/data";
import { ago } from "@/lib/market/format";
import { phrase, useI18n } from "@/lib/market/i18n";
import { markAlertsSeen, removeAlert, useMarket } from "@/lib/market/store";

export const Route = createFileRoute("/alertes")({ component: AlertesPage });

function AlertesPage() {
  const { tr, lang } = useI18n();
  const views = useMarket((s) => s.views);
  const alerts = useMarket((s) => s.alerts);
  const hidden = useMarket((s) => s.hidden);
  const mine = useMarket((s) => s.mine);
  const all = [...mine, ...LISTINGS].filter((l) => !hidden.includes(l.id));

  useEffect(() => {
    markAlertsSeen();
  }, []);

  const seen = views
    .map((v) => {
      const listing = all.find((l) => l.id === v.id);
      return listing ? { listing, at: v.at } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <AppShell>
      <h1 className="mt-4 text-2xl font-semibold">{tr("alerts")}</h1>
      <p className="text-sm text-muted">{tr("notifsLead")}</p>

      <section className="mt-5">
        <h2 className="text-lg font-semibold">{tr("stillUp")}</h2>
        {seen.length === 0 ? (
          <p className="mt-2 text-sm text-muted">{tr("stillUpEmpty")}</p>
        ) : (
          <ul className="mt-2 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
            {seen.map(({ listing, at }) => (
              <li key={listing.id}>
                <Link to="/annonce/$id" params={{ id: listing.id }} className="flex gap-3 p-3">
                  {listing.photos[0] ? (
                    <img src={listing.photos[0]} alt="" className="size-16 rounded-lg object-cover" />
                  ) : (
                    <span className="size-16 rounded-lg bg-mist" />
                  )}
                  <span className="min-w-0">
                    <span className="line-clamp-2 text-sm">
                      {phrase(lang, "stillLine", { title: listing.title })}
                    </span>
                    <span className="mt-1 block text-xs text-muted" suppressHydrationWarning>
                      {ago(at)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-semibold">{tr("yourAlerts")}</h2>
        {alerts.length === 0 ? (
          <p className="mt-2 text-sm text-muted">{tr("alertEmpty")}</p>
        ) : (
          <ul className="mt-2 space-y-2">
            {alerts.map((a) => {
              const n = filterListings(all, {
                q: a.q,
                cat: a.category,
                prov: a.province,
                max: "",
                etat: "",
                qui: "",
                tri: "recent",
              }).length;
              return (
                <li key={a.id} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-paper p-3">
                  <Link
                    to="/recherche"
                    search={{ q: a.q, cat: a.category, prov: a.province, max: "", etat: "", qui: "", tri: "recent" }}
                    className="min-w-0"
                  >
                    <span className="block font-semibold">{a.q}</span>
                    <span className="text-sm text-muted">{phrase(lang, "alertCount", { n })} · {a.province || tr("allCountry")}</span>
                  </Link>
                  <button type="button" className="text-sm font-semibold text-primary" onClick={() => removeAlert(a.id)}>
                    {tr("remove")}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-semibold">{tr("worksInKin")}</h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {POPULAR_SEARCHES.map((q) => (
            <Link
              key={q}
              to="/recherche"
              search={{ q, cat: "", prov: "Kinshasa", max: "", etat: "", qui: "", tri: "recent" }}
              className="rounded-full bg-paper px-3 py-2 text-sm font-semibold ring-1 ring-line"
            >
              {q}
            </Link>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
