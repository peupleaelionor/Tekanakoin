import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/market/shell";
import { ListingCard } from "@/components/market/cards";
import { LISTINGS } from "@/lib/market/data";
import { useMarket } from "@/lib/market/store";
import { useI18n } from "@/lib/market/i18n";

export const Route = createFileRoute("/favoris")({ component: FavorisPage });

function FavorisPage() {
  const saved = useMarket((s) => s.saved);
  const mine = useMarket((s) => s.mine);
  const hidden = useMarket((s) => s.hidden);
  const all = [...mine, ...LISTINGS];
  const items = saved
    .map((id) => all.find((l) => l.id === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l && !hidden.includes(l.id)));
  const { tr } = useI18n();

  return (
    <AppShell>
      <h1 className="mt-4 text-2xl font-semibold">{tr("favTitle")}</h1>
      <p className="text-sm text-muted">{tr("favKept")}</p>
      {items.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-line bg-paper p-6">
          <p className="font-semibold">{tr("favEmpty")}</p>
          <p className="mt-1 text-sm text-muted">{tr("favHint")}</p>
          <Link to="/" className="mt-4 inline-flex h-11 items-center font-semibold text-primary">
            {tr("seeAds")}
          </Link>
        </div>
      ) : (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {items.map((l) => (
            <li key={l.id}>
              <ListingCard listing={l} />
            </li>
          ))}
        </ul>
      )}
    </AppShell>
  );
}
