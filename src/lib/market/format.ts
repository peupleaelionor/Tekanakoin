import { parsePhoneNumberFromString } from "libphonenumber-js/min";
import { getLang, phrase } from "./i18n";
import type { Currency, Listing } from "./types";

/** Taux indicatif, pas le cours officiel. Sert seulement à afficher l'autre monnaie. */
export const FX_CDF_PER_USD = 2850;

export function formatMoney(amount: number, currency: Currency): string {
  const n = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(amount);
  return currency === "USD" ? `${n} $` : `${n} FC`;
}

export function otherMoney(amount: number, currency: Currency): { amount: number; currency: Currency } {
  if (currency === "USD") {
    return { amount: Math.round(amount * FX_CDF_PER_USD), currency: "CDF" };
  }
  return { amount: Math.max(1, Math.round(amount / FX_CDF_PER_USD)), currency: "USD" };
}

export function usdValue(listing: Listing): number | null {
  if (listing.price == null) return null;
  return listing.currency === "USD" ? listing.price : listing.price / FX_CDF_PER_USD;
}

function cdPhone(raw: string) {
  const phone = parsePhoneNumberFromString(raw.trim(), "CD");
  return phone?.isValid() ? phone : undefined;
}

/** Préfixes mobiles RDC (ARPTC) : le portefeuille suit l’opérateur. */
const LINES: { test: RegExp; label: string; wallet: string }[] = [
  { test: /^(81|82|83|86)/, label: "Vodacom", wallet: "M-Pesa" },
  { test: /^(80|84|85|89)/, label: "Orange", wallet: "Orange Money" },
  { test: /^(96|97|98|99)/, label: "Airtel", wallet: "Airtel Money" },
  { test: /^(90|91)/, label: "Africell", wallet: "" },
];

export function formatPhone(raw: string): string {
  const phone = cdPhone(raw);
  if (phone) return phone.formatInternational();
  const d = raw.replace(/\D/g, "");
  const n = d.startsWith("243") ? d.slice(3) : d;
  return `+243 ${n.slice(0, 2)} ${n.slice(2, 5)} ${n.slice(5, 7)} ${n.slice(7, 9)}`.trim();
}

export function waDigits(raw: string): string {
  const phone = cdPhone(raw);
  if (phone) return phone.number.replace(/\D/g, "");
  return raw.replace(/\D/g, "");
}

/** Numéro mobile congolais valide. Un indicatif fixe ou trop court n’ouvre pas WhatsApp. */
export function isReachablePhone(raw: string): boolean {
  const phone = cdPhone(raw);
  if (!phone) return false;
  const national = String(phone.nationalNumber);
  return national.length === 9 && /^[89]/.test(national);
}

export function phoneLine(raw: string): { label: string; wallet: string } | null {
  const phone = cdPhone(raw);
  if (!phone) return null;
  const national = String(phone.nationalNumber);
  const hit = LINES.find((line) => line.test.test(national));
  if (hit) return { label: hit.label, wallet: hit.wallet };
  return { label: "Mobile", wallet: "" };
}

export function ago(ts: number): string {
  const lang = getLang();
  const min = Math.max(0, Math.round((Date.now() - ts) / 60000));
  if (min < 1) return phrase(lang, "agoNow");
  if (min < 60) return phrase(lang, "agoMin", { n: min });
  const h = Math.round(min / 60);
  if (h < 24) return phrase(lang, h === 1 ? "agoHour" : "agoHours", { n: h });
  const d = Math.round(h / 24);
  if (d < 30) return phrase(lang, d === 1 ? "agoDay" : "agoDays", { n: d });
  const date = new Date(ts);
  if (lang === "ln") return `${date.getDate()}/${date.getMonth() + 1}`;
  return date.toLocaleDateString(lang === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "short" });
}

export const PAY_LABEL: Record<string, string> = {
  place: "Sur place",
  airtel: "Airtel Money",
  orange: "Orange Money",
  mpesa: "M-Pesa",
};
