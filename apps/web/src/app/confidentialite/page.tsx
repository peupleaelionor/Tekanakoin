import type { Metadata } from "next";

export const metadata: Metadata = { title: "Confidentialité — Tekanakoin" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 text-sm leading-relaxed text-gray-700 sm:px-6">
      <h1 className="text-3xl font-semibold text-gray-900">Confidentialité</h1>
      <p className="mt-4">Le compte et les messages que vous écrivez aujourd'hui restent dans votre navigateur. Ils ne partent pas vers un serveur tant que celui-ci n'est pas branché.</p>
      <p className="mt-3">Une annonce montre la ville, pas l'adresse exacte. Ne mettez pas votre code PIN, ni une pièce d'identité, dans une discussion.</p>
      <p className="mt-3">Pour faire retirer une information : contact@mabelegroup.com. Adresse provisoire de MabeleGroup.</p>
    </div>
  );
}
