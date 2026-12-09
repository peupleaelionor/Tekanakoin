import type { Metadata } from "next";

export const metadata: Metadata = { title: "Conditions — Tekanakoin" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 text-sm leading-relaxed text-gray-700 sm:px-6">
      <h1 className="text-3xl font-semibold text-gray-900">Conditions</h1>
      <p className="mt-4">Tekanakoin met en relation. Le contrat de vente se fait entre l'annonceur et l'acheteur, en général au moment de la remise.</p>
      <p className="mt-3">Les annonces marquées Exemple sont une démonstration. On ne peut pas les contacter, et elles ne représentent pas une offre réelle.</p>
      <p className="mt-3">Publier est gratuit. Les options payantes — mise en avant, compte professionnel, publicité — seront annoncées avant d'être débitées. Rien n'est prélevé aujourd'hui.</p>
      <p className="mt-3">MabeleGroup peut retirer une annonce signalée. Écrivez à contact@mabelegroup.com.</p>
    </div>
  );
}
