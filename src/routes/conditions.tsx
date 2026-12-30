import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/market/shell";
import { useI18n } from "@/lib/market/i18n";

export const Route = createFileRoute("/conditions")({ component: ConditionsPage });

function ConditionsPage() {
  const { tr } = useI18n();
  return (
    <AppShell>
      <h1 className="mt-4 text-2xl font-semibold">{tr("terms")}</h1>
      <ul className="mt-4 space-y-3 text-sm">
        <li>{tr("terms1")}</li>
        <li>{tr("terms2")}</li>
        <li>{tr("terms3")}</li>
        <li>{tr("terms4")}</li>
        <li>{tr("terms5")}</li>
        <li>{tr("terms6")}</li>
      </ul>
    </AppShell>
  );
}
