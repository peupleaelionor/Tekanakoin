import { useSyncExternalStore } from "react";
import type { Currency, Listing, MarketData, MisoAsk, Profile, ReportReason, Thread } from "./types";
import { hourStart, misoFare, nextIsFree } from "./miso";

const KEY = "tekanakoin-board";

const initial: MarketData = {
  saved: [],
  follows: [],
  hidden: [],
  reports: [],
  alerts: [],
  offers: [],
  threads: [],
  views: [],
  shares: [],
  mine: [],
  alertsSeenAt: 0,
  profile: { name: "", phone: "" },
  miso: [],
};

let state: MarketData = initial;
const listeners = new Set<() => void>();
let booted = false;
let ready = false;

export function isMarketReady() {
  return ready;
}

function emit() {
  listeners.forEach((l) => l());
}

function boot() {
  if (booted || typeof window === "undefined") return;
  booted = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<MarketData>;
      state = { ...initial, ...parsed };
    }
  } catch {
    state = initial;
  }
}

function commit(next: MarketData) {
  boot();
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* quota photos : on garde la session */
  }
  emit();
}

export function useMarket<T>(select: (data: MarketData) => T): T {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => select(state),
    () => select(initial),
  );
}

export function hydrateMarket() {
  const before = state;
  boot();
  const became = !ready;
  ready = true;
  if (state !== before || became) emit();
}

function uid(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function toggleSave(id: string) {
  boot();
  const saved = state.saved.includes(id) ? state.saved.filter((x) => x !== id) : [id, ...state.saved];
  commit({ ...state, saved });
}

export function toggleFollow(id: string) {
  boot();
  const follows = state.follows.includes(id)
    ? state.follows.filter((x) => x !== id)
    : [id, ...state.follows];
  commit({ ...state, follows });
}

export function hideListing(id: string, reason: ReportReason = "photo") {
  boot();
  const reports = [{ id, reason, at: Date.now() }, ...(state.reports ?? []).filter((r) => r.id !== id)];
  if (state.hidden.includes(id)) {
    commit({ ...state, reports });
    return;
  }
  commit({ ...state, hidden: [id, ...state.hidden], reports });
}

export function unhideListing(id: string) {
  boot();
  commit({ ...state, hidden: state.hidden.filter((x) => x !== id) });
}

export function setProfile(profile: Profile) {
  boot();
  commit({
    ...state,
    profile: { name: profile.name.trim().slice(0, 40), phone: profile.phone.replace(/\s/g, "").slice(0, 16) },
  });
}

export function recordView(id: string) {
  boot();
  const views = [{ id, at: Date.now() }, ...state.views.filter((v) => v.id !== id)].slice(0, 40);
  commit({ ...state, views });
}

export function recordShare(id: string) {
  boot();
  commit({ ...state, shares: [{ id, at: Date.now() }, ...state.shares].slice(0, 40) });
}

export function markAlertsSeen() {
  boot();
  commit({ ...state, alertsSeenAt: Date.now() });
}

export function addAlert(input: { q: string; category: string; province: string }) {
  boot();
  const exists = state.alerts.some(
    (a) => a.q === input.q && a.category === input.category && a.province === input.province,
  );
  if (exists) return false;
  commit({
    ...state,
    alerts: [{ id: uid("a"), ...input, createdAt: Date.now() }, ...state.alerts].slice(0, 30),
  });
  return true;
}

export function removeAlert(id: string) {
  boot();
  commit({ ...state, alerts: state.alerts.filter((a) => a.id !== id) });
}

export function openThread(listingId: string): string {
  boot();
  const found = state.threads.find((t) => t.listingId === listingId);
  if (found) return found.id;
  const thread: Thread = { id: uid("t"), listingId, messages: [] };
  commit({ ...state, threads: [thread, ...state.threads] });
  return thread.id;
}

export function sendMessage(listingId: string, text: string) {
  const clean = text.trim();
  if (!clean) return "";
  boot();
  const id = openThread(listingId);
  const threads = state.threads.map((t) =>
    t.id === id
      ? { ...t, messages: [...t.messages, { id: uid("m"), from: "me" as const, text: clean, at: Date.now() }] }
      : t,
  );
  commit({ ...state, threads });
  return id;
}

export function sendOffer(listingId: string, amount: number, currency: Currency, note: string) {
  boot();
  const offer = {
    id: uid("o"),
    listingId,
    amount,
    currency,
    note: note.trim(),
    createdAt: Date.now(),
  };
  commit({ ...state, offers: [offer, ...state.offers] });
  const line = note.trim()
    ? `Offre : ${amount} ${currency === "USD" ? "$" : "FC"}. ${note.trim()}`
    : `Offre : ${amount} ${currency === "USD" ? "$" : "FC"}.`;
  return sendMessage(listingId, line);
}

export function askMiso(listing: Listing): MisoAsk | null {
  boot();
  const miso = state.miso ?? [];
  const start = hourStart();
  const already = miso.find((item) => item.listingId === listing.id && item.start === start);
  if (already) return already;
  const free = nextIsFree(listing.id, miso, state.threads);
  const item: MisoAsk = {
    id: uid("miso"),
    listingId: listing.id,
    area: listing.area,
    start,
    priceFc: free ? 0 : misoFare(),
    free,
  };
  commit({ ...state, miso: [item, ...miso] });
  return item;
}

export function publishListing(listing: Listing) {
  boot();
  commit({ ...state, mine: [listing, ...state.mine.filter((l) => l.id !== listing.id)] });
}

export function renewListing(id: string) {
  boot();
  commit({
    ...state,
    mine: state.mine.map((l) => (l.id === id ? { ...l, postedAt: Date.now(), badges: l.badges.includes("Nouveau") ? l.badges : ["Nouveau", ...l.badges] } : l)),
  });
}

export function removeMine(id: string) {
  boot();
  commit({ ...state, mine: state.mine.filter((l) => l.id !== id) });
}
