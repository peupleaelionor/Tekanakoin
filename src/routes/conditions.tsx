import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/market/shell";

export const Route = createFileRoute("/conditions")({ component: ConditionsPage });

function ConditionsPage() {
  return (
    <AppShell>
      <h1 className="mt-4 text-2xl font-semibold">Conditions</h1>
      <ul className="mt-4 space-y-3 text-sm">
        <li>Vous êtes responsable de ce que vous publiez : le bien, le prix, les photos, le lieu.</li>
        <li>Tekanakoin n’est pas partie au marché. L’argent va du client au vendeur, pas par ici.</li>
        <li>Pas d’acompte exigé avant que l’acheteur ait vu le bien, le véhicule ou le lieu.</li>
        <li>Interdit : arnaque, bien volé, faux papiers, frais pour postuler, demande de code PIN.</li>
        <li>Une annonce signalée peut être masquée sur l’appareil de celui qui signale.</li>
        <li>Le taux entre dollar et franc affiché est indicatif. Ce n’est pas le cours de la banque centrale.</li>
      </ul>
    </AppShell>
  );
}
