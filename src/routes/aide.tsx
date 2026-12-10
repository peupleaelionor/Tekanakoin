import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/market/shell";
import { CATEGORIES } from "@/lib/market/data";

export const Route = createFileRoute("/aide")({ component: AidePage });

function AidePage() {
  return (
    <AppShell>
      <h1 className="mt-4 text-2xl font-semibold">Aide</h1>
      <div className="mt-4 space-y-4 text-sm">
        <p>
          Cherchez par mot, catégorie ou province. Une faute ou un accent manquant passe quand même.
          La carte est dans Recherche. Le cœur garde une annonce. Alerte mémorise une recherche. Offre et message proposent des phrases :
          vous les corrigez, puis vous envoyez. Rien ne part tout seul.
        </p>
        <p>
          Depuis Compte, vous modifiez, renouvelez ou retirez vos annonces. Suivis montre les vendeurs suivis et
          les annonces que vous avez masquées : Réafficher les remet dans le fil. Un numéro joignable ouvre
          WhatsApp. La carte montre le quartier, pas l’adresse de la porte.
        </p>
        <p>
          Véhicule : carte rose, essai de jour, pas d’acompte. High-tech : allumez avant de payer. Groupe :
          faites-le tourner. Emploi : jamais de frais pour postuler. Immobilier : visite avant tout acompte.
        </p>
      </div>
      <ul className="mt-6 space-y-3">
        {CATEGORIES.map((c) => (
          <li key={c.id} className="rounded-2xl border border-line bg-paper p-4">
            <p className="font-semibold">{c.label}</p>
            <p className="mt-1 text-sm text-muted">{c.hint}</p>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
