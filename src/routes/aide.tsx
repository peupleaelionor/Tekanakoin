import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/market/shell";
import { CATEGORIES } from "@/lib/market/data";
import { useI18n, type Key } from "@/lib/market/i18n";

export const Route = createFileRoute("/aide")({ component: AidePage });

function AidePage() {
  const { tr } = useI18n();
  return (
    <AppShell>
      <h1 className="mt-4 text-2xl font-semibold">{tr("help")}</h1>
      <div className="mt-4 space-y-4 text-sm">
        <p>{tr("aide1")}</p>
        <p>{tr("aide2")}</p>
        <p>{tr("aide3")}</p>
      </div>
      <ul className="mt-6 space-y-3">
        {CATEGORIES.map((c) => (
          <li key={c.id} className="rounded-2xl border border-line bg-paper p-4">
            <p className="font-semibold">{tr(`cat_${c.id}` as Key)}</p>
            <p className="mt-1 text-sm text-muted">{tr(`hint_${c.id}` as Key)}</p>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
