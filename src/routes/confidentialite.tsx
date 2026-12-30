import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/market/shell";
import { useI18n } from "@/lib/market/i18n";

export const Route = createFileRoute("/confidentialite")({ component: PrivacyPage });

function PrivacyPage() {
  const { tr } = useI18n();
  return (
    <AppShell>
      <h1 className="mt-4 text-2xl font-semibold">{tr("privacy")}</h1>
      <div className="mt-4 space-y-3 text-sm">
        <p>{tr("priv1")}</p>
        <p>{tr("priv2")}</p>
        <p>
          {tr("priv3").replace("contact@mabelegroup.com", "")}
          <a className="font-semibold text-primary" href="mailto:contact@mabelegroup.com">contact@mabelegroup.com</a>.
        </p>
      </div>
    </AppShell>
  );
}
