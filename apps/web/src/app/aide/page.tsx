import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Aide — Tekanakoin" };

const steps = [
  ["1. Compte", "Indiquez votre nom et votre ville. Le compte reste sur votre téléphone pour l'instant.", "/compte"],
  ["2. Annonce", "Une photo, un prix, une ville. L'annonce apparaît tout de suite.", "/sell"],
  ["3. Message", "Depuis l'annonce, écrivez au vendeur. Proposez un lieu public et un horaire.", "/messages"],
  ["4. Remise", "Regardez le bien avant de payer. N'envoyez pas d'acompte, ne donnez pas votre code PIN.", "/a-propos"],
];

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-semibold text-gray-900">Aide</h1>
      <p className="mt-3 text-sm leading-relaxed text-gray-600">
        Quatre gestes, et l'échange est lancé. Pour une question sur le site : contact@mabelegroup.com.
      </p>
      <ol className="mt-8 space-y-4">
        {steps.map(([title, text, href]) => (
          <li key={title} className="rounded-2xl border border-line bg-white p-5">
            <h2 className="font-semibold text-gray-900">{title}</h2>
            <p className="mt-1 text-sm text-gray-600">{text}</p>
            <Link href={href} className="mt-3 inline-flex text-sm font-semibold text-primary-700">
              Ouvrir
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
