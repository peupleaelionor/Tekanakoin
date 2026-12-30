import type { MisoAsk, Thread } from "./types";

const SHIFT = 60 * 60 * 1000;

/** Heure de Kinshasa (UTC+1, sans changement d'heure). */
export function kinHour(now = new Date()): number {
  return new Date(now.getTime() + SHIFT).getUTCHours();
}

export function hourStart(now = new Date()): number {
  const shifted = new Date(now.getTime() + SHIFT);
  return Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate(), shifted.getUTCHours()) - SHIFT;
}

/** Un trajet de moto. Le vendredi soir et le matin du week-end coûtent plus. */
export function misoFare(now = new Date()): number {
  const shifted = new Date(now.getTime() + SHIFT);
  const hour = shifted.getUTCHours();
  const day = shifted.getUTCDay();
  if ((day === 5 && hour >= 17 && hour < 21) || ((day === 6 || day === 0) && hour >= 7 && hour < 12)) return 3000;
  if (hour >= 17 && hour < 21) return 2500;
  return 1500;
}

export function nextIsFree(listingId: string, miso: MisoAsk[], threads: Thread[], now = Date.now()): boolean {
  const last = miso
    .filter((item) => item.listingId === listingId && item.start + SHIFT <= now)
    .sort((a, b) => b.start - a.start)[0];
  if (!last) return false;
  const thread = threads.find((item) => item.listingId === listingId);
  const wrote = thread?.messages.some((message) => message.at >= last.start && message.at < last.start + SHIFT) ?? false;
  return !wrote;
}
