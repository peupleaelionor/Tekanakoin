import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/market/shell";

export const Route = createFileRoute("/confidentialite")({ component: PrivacyPage });

function PrivacyPage() {
  return (
    <AppShell>
      <h1 className="mt-4 text-2xl font-semibold">Confidentialité</h1>
      <div className="mt-4 space-y-3 text-sm">
        <p>
          Les annonces que vous déposez, vos favoris, vos alertes et vos messages restent sur cet appareil.
          Ils ne partent pas vers un compte tant que vous n’en ouvrez pas un.
        </p>
        <p>
          Le fil que tout le monde voit est le marché publié par Tekanakoin. Le numéro d’un vendeur sert à
          le joindre. Ce n’est pas un numéro de MabeleGroup.
        </p>
        <p>
          Pour une question sur vos données : <a className="font-semibold text-primary" href="mailto:contact@mabelegroup.com">contact@mabelegroup.com</a>.
        </p>
      </div>
    </AppShell>
  );
}
