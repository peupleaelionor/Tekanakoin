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

export function formatPhone(raw: string): string {
  const d = raw.replace(/\D/g, "");
  const n = d.startsWith("243") ? d.slice(3) : d;
  return `+243 ${n.slice(0, 2)} ${n.slice(2, 5)} ${n.slice(5, 7)} ${n.slice(7, 9)}`.trim();
}

export function waDigits(raw: string): string {
  return raw.replace(/\D/g, "");
}

/** Préfixe 12 : pas une tranche mobile congolaise. L'appel ne joint personne. */
export function isReachablePhone(raw: string): boolean {
  const n = waDigits(raw);
  const national = n.startsWith("243") ? n.slice(3) : n;
  return national.length === 9 && !national.startsWith("12") && !national.startsWith("00");
}

export function ago(ts: number): string {
  const min = Math.round((Date.now() - ts) / 60000);
  if (min < 1) return "à l'instant";
  if (min < 60) return `il y a ${min} min`;
  const h = Math.round(min / 60);
  if (h < 24) return h === 1 ? "il y a 1 h" : `il y a ${h} h`;
  const d = Math.round(h / 24);
  if (d < 30) return d === 1 ? "il y a 1 jour" : `il y a ${d} jours`;
  return new Date(ts).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}

export const PAY_LABEL: Record<string, string> = {
  place: "Sur place",
  airtel: "Airtel Money",
  orange: "Orange Money",
  mpesa: "M-Pesa",
};
