import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/market/shell";

export const Route = createFileRoute("/a-propos")({ component: AboutPage });

function AboutPage() {
  return (
    <AppShell>
      <h1 className="mt-4 text-2xl font-semibold">À propos</h1>
      <p className="mt-3 text-sm">
        Tekanakoin est une place d’annonces pour toute la République démocratique du Congo : véhicules,
        maison, high-tech, services, mode, emploi, immobilier, agricole. Pas seulement Kinshasa, et pas
        seulement un rayon inventé autour de vous.
      </p>
      <p className="mt-3 text-sm">
        Le prix est écrit dans une monnaie, dollar ou franc, et l’autre est calculée à côté. La commune
        est écrite. Le contact se fait ici, sans compte Facebook. L’argent ne passe pas par Tekanakoin :
        on paie sur place, ou par mobile money une fois le bien vu.
      </p>
      <h2 className="mt-6 text-lg font-semibold">Développé par MabeleGroup</h2>
      <p className="mt-2 text-sm">
        Écrire à <a className="font-semibold text-primary" href="mailto:contact@mabelegroup.com">contact@mabelegroup.com</a>.
        Pas de numéro public : le contact d’une annonce est celui du vendeur, pas celui de la maison.
      </p>
      <h2 className="mt-6 text-lg font-semibold">Comment la maison se rémunère</h2>
      <ul className="mt-2 space-y-1 text-sm">
        <li>Déposer une annonce est gratuit pour l’instant.</li>
        <li>Plus tard : mise en avant payée par mobile money, comptes professionnels au mois, publicité de marques.</li>
        <li>Jamais de commission sur un marché conclu entre l’acheteur et le vendeur.</li>
      </ul>
      <Link to="/" className="mt-6 inline-flex h-11 items-center font-semibold text-primary">
        Retour aux annonces
      </Link>
    </AppShell>
  );
}
