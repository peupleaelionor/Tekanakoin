import type { Listing } from "./types";
import { PAY_LABEL, formatMoney } from "./format";

export type DraftPrompt = { key: string; label: string; text: string };

/** Phrases prêtes à éditer. Jamais envoyées toutes seules. */
export function messagePrompts(listing: Listing): DraftPrompt[] {
  const where =
    listing.area === listing.province
      ? `${listing.province} (la commune se confirme avec vous)`
      : listing.area;
  const title = listing.title;
  const money = listing.price == null ? "" : formatMoney(listing.price, listing.currency);
  const job = listing.category === "emploi";
  const visit = job
    ? `On peut se voir aujourd’hui à ${where}, dans un lieu public. Je ne paie aucun frais pour postuler.`
    : listing.category === "immobilier"
      ? `Je veux visiter aujourd’hui à ${where}, avant tout acompte.`
      : `Je peux passer aujourd’hui à ${where}. Lieu public, je paie après avoir vu.`;
  const tomorrow = job
    ? `Demain matin, un entretien à ${where} vous va ? Lieu public, sans frais.`
    : `Demain matin, ça vous va ? Rendez-vous à ${where}, lieu public.`;
  const price: DraftPrompt =
    listing.price == null
      ? {
          key: "prix",
          label: "Quel prix ?",
          text: `Bonjour, quel est le prix de « ${title} » sur place, en dollars ou en francs ?`,
        }
      : listing.negotiable
        ? {
            key: "prix",
            label: "Un peu moins",
            text: `Le prix affiché est ${money}. Si je passe aujourd’hui, vous pouvez descendre un peu ?`,
          }
        : {
            key: "prix",
            label: "Dernier prix",
            text: `Le prix affiché, ${money}, est bien le dernier ?`,
          };
  const payNames = listing.pay.map((p) => PAY_LABEL[p] ?? p).join(", ");
  return [
    { key: "dispo", label: "Toujours là ?", text: `Bonjour, « ${title} » est toujours disponible ?` },
    price,
    { key: "today", label: "Aujourd’hui", text: visit },
    { key: "tomorrow", label: "Demain matin", text: tomorrow },
    categoryPrompt(listing),
    {
      key: "inclus",
      label: "Ce qui est inclus",
      text:
        job
          ? `Le poste, le lieu et le salaire de « ${title} » sont bien ceux de l’annonce ?`
          : listing.category === "services"
            ? `Qu’est-ce qui est inclus dans le tarif de « ${title} », et qu’est-ce qui se paie en plus ?`
            : `Qu’est-ce qui est inclus avec « ${title} », et qu’est-ce qui ne l’est pas ?`,
    },
    job
      ? { key: "pay", label: "Sans frais", text: "Je postule sans envoyer d’argent, et sans donner de code." }
      : { key: "pay", label: "Comment payer", text: `Vous acceptez ${payNames}. On règle après avoir vu le bien.` },
    {
      key: "safe",
      label: "Voir, puis payer",
      text: job
        ? "Je ne verse rien pour être reçu. Pas de code PIN, pas de frais de dossier."
        : "Je ne verse rien avant d’avoir vu. Pas de code PIN, pas d’acompte à distance.",
    },
  ];
}

export function offerNotes(listing: Listing): DraftPrompt[] {
  return [
    { key: "pass", label: "Je passe", text: `Si ce montant vous va, je passe aujourd’hui à ${listing.area}.` },
    { key: "last", label: "Dernière offre", text: "C’est ma dernière offre. Je viens voir sur place avant de payer." },
    { key: "after", label: "Après avoir vu", text: "Je paie ce montant après avoir vu, pas avant." },
  ];
}

/** Bloque une demande de code ou d’argent avant la rencontre. Une phrase qui refuse le PIN passe. */
export function draftWarning(text: string): string | null {
  if (
    /(envoy\w*|donn\w*|communiqu\w*).{0,30}(pin|code secret)|western union|moneygram|frais de dossier|payez d'abord|versement avant/i.test(
      text,
    )
  ) {
    return "Ce texte demande un code ou un paiement avant la rencontre. Enlevez-le : on voit d’abord.";
  }
  return null;
}

function categoryPrompt(listing: Listing): DraftPrompt {
  const map: Record<string, DraftPrompt> = {
    vehicules: {
      key: "cat",
      label: "Carte rose",
      text: "La carte rose est là pour un essai de jour ? Je regarde le moteur en marche avant de parler d’argent.",
    },
    hightech: {
      key: "cat",
      label: "Allumer devant vous",
      text: "Je veux l’allumer devant vous avant de payer. Si ça ne s’allume pas, je ne prends pas.",
    },
    maison: { key: "cat", label: "Tester sur place", text: "Je veux le tester sur place avant de partir avec." },
    mode: { key: "cat", label: "Essayer la taille", text: "Je peux essayer la taille sur place avant de payer ?" },
    loisirs: { key: "cat", label: "Essayer en main", text: "Je peux l’essayer en main, ou branché, avant de payer ?" },
    services: { key: "cat", label: "Tarif de départ", text: "Le tarif affiché est celui du départ, sans supplément caché ?" },
    immobilier: { key: "cat", label: "Visite d’abord", text: "Je visite avant tout acompte. Quel créneau cette semaine ?" },
    emploi: { key: "cat", label: "Sans frais", text: "Je postule. Je ne paie aucun frais, et je ne communique aucun code." },
    agricole: {
      key: "cat",
      label: "Voir le lot",
      text: "Je veux voir le lot avant de payer le chargement. C’est possible aujourd’hui ?",
    },
    autres: { key: "cat", label: "Voir en main", text: "Je peux voir l’article en main avant de payer ?" },
  };
  return map[listing.category] ?? map.autres!;
}
