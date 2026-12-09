import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "À propos — Tekanakoin",
  description: "Tekanakoin est développé par MabeleGroup. Petites annonces pour toute la RDC.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="text-sm font-medium text-primary-700">À propos</p>
      <h1 className="mt-1 text-3xl font-semibold text-gray-900">Tekanakoin est déjà ouvert</h1>
      <p className="mt-4 text-base leading-relaxed text-gray-700">
        Tekanakoin est la plateforme d'annonces développée par MabeleGroup, une startup en création. Un particulier vend ce qu'il a. Un professionnel propose un service, un local ou un emploi. On se parle dans la messagerie, on se retrouve dans un lieu public, et on paie sur place.
      </p>
      <p className="mt-3 text-base leading-relaxed text-gray-700">
        Le marché affiché aujourd'hui sert à montrer le parcours. Il ne manque plus que les annonces des habitants, et que l'on fasse connaître le site.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-gray-900">Comment la société se rémunère</h2>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-gray-700">
          <li>Publier une annonce est gratuit. C'est voulu, le temps de remplir le marché.</li>
          <li>Plus tard, une mise en avant se paiera en mobile money : remonter l'annonce, ou ajouter le badge Urgent.</li>
          <li>Les professionnels — agences, boutiques, coopératives — pourront prendre un compte mensuel.</li>
          <li>La publicité des marques viendra quand l'audience sera réelle.</li>
          <li>Tekanakoin ne prend pas de commission sur un paiement conclu sur place entre deux personnes.</li>
        </ul>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-canvas p-5">
        <h2 className="text-lg font-semibold text-gray-900">MabeleGroup</h2>
        <p className="mt-2 text-sm leading-relaxed text-gray-700">
          Écrivez-nous à <a className="font-semibold text-primary-700" href="mailto:contact@mabelegroup.com">contact@mabelegroup.com</a>. Cette adresse est provisoire. Le numéro de téléphone n'est pas encore publié.
        </p>
        <Link href="/aide" className="mt-4 inline-flex text-sm font-semibold text-primary-700">
          Voir comment publier et écrire à un vendeur
        </Link>
      </section>
    </div>
  );
}
