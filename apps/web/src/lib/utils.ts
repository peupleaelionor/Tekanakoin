import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number, currency: string): string {
  const currencyMap: Record<string, { locale: string; code: string }> = {
    USD: { locale: "en-US", code: "USD" },
    EUR: { locale: "fr-FR", code: "EUR" },
    CDF: { locale: "fr-CD", code: "CDF" },
    XAF: { locale: "fr-CM", code: "XAF" },
  };
  const config = currencyMap[currency] || { locale: "en-US", code: currency };
  const whole = currency === "CDF" || Number.isInteger(price);
  return new Intl.NumberFormat(config.locale, {
    style: "currency",
    currency: config.code,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(price);
}

export function timeAgo(date: Date | string): string {
  const now = new Date();
  const d = typeof date === "string" ? new Date(date) : date;
  const seconds = Math.floor((now.getTime() - d.getTime()) / 1000);
  if (seconds < 60) return "à l'instant";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `il y a ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `il y a ${hours} h`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `il y a ${days} j`;
  return d.toLocaleDateString();
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}
