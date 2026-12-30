import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/market/shell";
import { useI18n } from "@/lib/market/i18n";

export const Route = createFileRoute("/a-propos")({ component: AboutPage });

function AboutPage() {
  const { tr } = useI18n();
  return (
    <AppShell>
      <h1 className="mt-4 text-2xl font-semibold">{tr("about")}</h1>
      <p className="mt-3 text-sm">{tr("about1")}</p>
      <p className="mt-3 text-sm">{tr("about2")}</p>
      <h2 className="mt-6 text-lg font-semibold">{tr("aboutBy")}</h2>
      <p className="mt-2 text-sm">
        <a className="font-semibold text-primary" href="mailto:contact@mabelegroup.com">contact@mabelegroup.com</a>
        . {tr("aboutMail")}
      </p>
      <h2 className="mt-6 text-lg font-semibold">{tr("aboutPay")}</h2>
      <ul className="mt-2 space-y-1 text-sm">
        <li>{tr("aboutFree")}</li>
        <li>{tr("aboutLater")}</li>
        <li>{tr("aboutNever")}</li>
      </ul>
      <Link to="/" className="mt-6 inline-flex h-11 items-center font-semibold text-primary">
        {tr("backAds")}
      </Link>
    </AppShell>
  );
}
