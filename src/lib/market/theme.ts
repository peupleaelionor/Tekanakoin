import { useSyncExternalStore } from "react";

export const THEME_KEY = "tekanakoin-theme";
export const THEME_CHOICES = ["light", "dark", "night", "system"] as const;
export type ThemeChoice = (typeof THEME_CHOICES)[number];

export const THEME_BOOT = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t==="system"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}if(t==="dark"||t==="night")document.documentElement.dataset.theme=t}catch(e){}})();`;

function readChoice(): ThemeChoice {
  if (typeof localStorage === "undefined") return "light";
  const saved = localStorage.getItem(THEME_KEY);
  return THEME_CHOICES.includes(saved as ThemeChoice) ? (saved as ThemeChoice) : "light";
}

let choice: ThemeChoice = "light";
const listeners = new Set<() => void>();

function resolved(next: ThemeChoice): "light" | "dark" | "night" {
  if (next !== "system") return next;
  if (typeof matchMedia === "undefined") return "light";
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function applyTheme(next: ThemeChoice) {
  choice = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    /* private mode */
  }
  const look = resolved(next);
  const root = document.documentElement;
  if (look === "light") delete root.dataset.theme;
  else root.dataset.theme = look;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", look === "night" ? "#0F1C2E" : look === "dark" ? "#0E1217" : "#0A4D8C");
  listeners.forEach((fn) => fn());
}

let watching = false;

export function hydrateTheme() {
  applyTheme(readChoice());
  if (watching || typeof matchMedia === "undefined") return;
  watching = true;
  try {
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
      if (choice === "system") applyTheme("system");
    });
  } catch {
    /* ignore */
  }
}

export function useTheme() {
  const current = useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    () => choice,
    () => "light" as ThemeChoice,
  );
  return { theme: current, setTheme: applyTheme };
}

export type MarketMoment = "day" | "evening" | "late" | "weekend";

/** Kinshasa clock, not the phone's timezone. */
export function marketMoment(now = new Date()): MarketMoment {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Kinshasa", hour: "numeric", hourCycle: "h23" }).format(now),
  );
  const day = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Kinshasa", weekday: "short" }).format(now);
  if ((day === "Sat" || day === "Sun") && hour >= 8 && hour < 17) return "weekend";
  if (hour >= 17 && hour < 22) return "evening";
  if (hour >= 22 || hour < 5) return "late";
  return "day";
}

export function tap(kind: "light" | "success" | "warn") {
  try {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pattern = kind === "success" ? [12, 30, 16] : kind === "warn" ? [28, 40, 28] : 12;
    navigator.vibrate?.(pattern);
  } catch {
    /* iOS has no vibrate */
  }
}
