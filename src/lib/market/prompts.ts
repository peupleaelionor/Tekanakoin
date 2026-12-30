import type { Listing, PayMethod } from "./types";
import { formatMoney } from "./format";
import { phrase, type Key, type Lang } from "./i18n";

export type DraftPrompt = { key: string; label: string; text: string };

const PAY_KEY: Record<PayMethod, Key> = {
  place: "payPlace",
  airtel: "payAirtel",
  orange: "payOrange",
  mpesa: "payMpesa",
};

/** Phrases prêtes à éditer. Jamais envoyées toutes seules. */
export function messagePrompts(listing: Listing, lang: Lang): DraftPrompt[] {
  const where =
    listing.area === listing.province ? phrase(lang, "whereVague", { province: listing.province }) : listing.area;
  const title = listing.title;
  const money = listing.price == null ? "" : formatMoney(listing.price, listing.currency);
  const job = listing.category === "emploi";
  const visit = job
    ? phrase(lang, "pTodayJob", { where })
    : listing.category === "immobilier"
      ? phrase(lang, "pTodayHome", { where })
      : phrase(lang, "pTodayVisit", { where });
  const tomorrow = job ? phrase(lang, "pTomorrowJob", { where }) : phrase(lang, "pTomorrowBody", { where });
  const price: DraftPrompt =
    listing.price == null
      ? { key: "prix", label: phrase(lang, "pAsk"), text: phrase(lang, "pAskBody", { title }) }
      : listing.negotiable
        ? { key: "prix", label: phrase(lang, "pLess"), text: phrase(lang, "pLessBody", { money }) }
        : { key: "prix", label: phrase(lang, "pLast"), text: phrase(lang, "pLastBody", { money }) };
  const payNames = listing.pay.map((p) => phrase(lang, PAY_KEY[p] ?? "payPlace")).join(", ");
  return [
    { key: "dispo", label: phrase(lang, "pDispo"), text: phrase(lang, "pDispoBody", { title }) },
    price,
    { key: "today", label: phrase(lang, "pToday"), text: visit },
    { key: "tomorrow", label: phrase(lang, "pTomorrow"), text: tomorrow },
    categoryPrompt(listing, lang),
    {
      key: "inclus",
      label: phrase(lang, "pIn"),
      text: job
        ? phrase(lang, "pInJob", { title })
        : listing.category === "services"
          ? phrase(lang, "pInSvc", { title })
          : phrase(lang, "pInBody", { title }),
    },
    job
      ? { key: "pay", label: phrase(lang, "pFree"), text: phrase(lang, "pFreeBody") }
      : { key: "pay", label: phrase(lang, "pHow"), text: phrase(lang, "pHowBody", { pay: payNames }) },
    {
      key: "safe",
      label: phrase(lang, "pSee"),
      text: job ? phrase(lang, "pSeeJob") : phrase(lang, "pSeeBody"),
    },
  ];
}

export function offerNotes(listing: Listing, lang: Lang): DraftPrompt[] {
  return [
    { key: "pass", label: phrase(lang, "oPass"), text: phrase(lang, "oPassBody", { area: listing.area }) },
    { key: "last", label: phrase(lang, "oLast"), text: phrase(lang, "oLastBody") },
    { key: "after", label: phrase(lang, "oAfter"), text: phrase(lang, "oAfterBody") },
  ];
}

/** Bloque une demande de code ou d’argent avant la rencontre. Une phrase qui refuse le PIN passe. */
export function draftWarning(text: string, lang: Lang): string | null {
  if (
    /(envoy\w*|donn\w*|communiqu\w*|send|share|tinda|pesa).{0,40}(pin|code secret)|western union|moneygram|frais de dossier|payez d'abord|versement avant|pay first|futa liboso/i.test(
      text,
    )
  ) {
    return phrase(lang, "warnDraft");
  }
  return null;
}

function categoryPrompt(listing: Listing, lang: Lang): DraftPrompt {
  const map: Record<string, DraftPrompt> = {
    vehicules: { key: "cat", label: phrase(lang, "pRose"), text: phrase(lang, "pRoseBody") },
    hightech: { key: "cat", label: phrase(lang, "pPower"), text: phrase(lang, "pPowerBody") },
    maison: { key: "cat", label: phrase(lang, "pTry"), text: phrase(lang, "pTryBody") },
    mode: { key: "cat", label: phrase(lang, "pFit"), text: phrase(lang, "pFitBody") },
    loisirs: { key: "cat", label: phrase(lang, "pHand"), text: phrase(lang, "pHandBody") },
    services: { key: "cat", label: phrase(lang, "pStart"), text: phrase(lang, "pStartBody") },
    immobilier: { key: "cat", label: phrase(lang, "pVisit"), text: phrase(lang, "pVisitBody") },
    emploi: { key: "cat", label: phrase(lang, "pApply"), text: phrase(lang, "pApplyBody") },
    agricole: { key: "cat", label: phrase(lang, "pLot"), text: phrase(lang, "pLotBody") },
    autres: { key: "cat", label: phrase(lang, "pHold"), text: phrase(lang, "pHoldBody") },
  };
  return map[listing.category] ?? map.autres!;
}
