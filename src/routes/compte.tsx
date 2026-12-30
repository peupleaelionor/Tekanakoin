import { createFileRoute, Link } from "@tanstack/react-router";
import { Bookmark, ChevronRight, Eye, MessageCircle, Share2, Tag, Users } from "lucide-react";
import { useState, type FormEvent } from "react";
import { AppShell } from "@/components/market/shell";
import { ListingCard } from "@/components/market/cards";
import { LISTINGS } from "@/lib/market/data";
import { ago, formatMoney, isReachablePhone } from "@/lib/market/format";
import { removeMine, renewListing, setProfile, unhideListing, useMarket } from "@/lib/market/store";
import { useI18n, type Key } from "@/lib/market/i18n";
import { flags } from "@/lib/market/flags";
import { THEME_CHOICES, useTheme } from "@/lib/market/theme";

function ThemePicker() {
  const { tr } = useI18n();
  const { theme, setTheme } = useTheme();
  const label: Record<(typeof THEME_CHOICES)[number], Key> = {
    light: "themeLight",
    dark: "themeDark",
    night: "themeNight",
    system: "themeSystem",
  };
  return (
    <div className="mt-3">
      <p className="text-sm font-semibold">{tr("themeLook")}</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {THEME_CHOICES.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setTheme(id)}
            className={`h-11 rounded-full text-sm font-semibold ${theme === id ? "bg-primary text-on-primary" : "bg-paper text-ink ring-1 ring-line"}`}
          >
            {tr(label[id])}
          </button>
        ))}
      </div>
    </div>
  );
}

export const Route = createFileRoute("/compte")({ component: ComptePage });

const WEEK = 7 * 86400000;
const fresh = { id: "" };
const inbox = { t: "", d: "" };

function ComptePage() {
  const [tab, setTab] = useState<"apercu" | "annonces" | "stats" | "suivis">("apercu");
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [renewed, setRenewed] = useState<string | null>(null);
  const [savedProfile, setSavedProfile] = useState(false);
  const { tr } = useI18n();
  const mine = useMarket((s) => s.mine);
  const threads = useMarket((s) => s.threads);
  const saved = useMarket((s) => s.saved);
  const views = useMarket((s) => s.views);
  const shares = useMarket((s) => s.shares);
  const follows = useMarket((s) => s.follows);
  const offers = useMarket((s) => s.offers);
  const hidden = useMarket((s) => s.hidden);
  const profile = useMarket((s) => s.profile);
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const sig = `${profile.name}\n${profile.phone}`;
  const [seenSig, setSeenSig] = useState(sig);
  if (seenSig !== sig && name === "" && phone === "") {
    setSeenSig(sig);
    setName(profile.name);
    setPhone(profile.phone);
  }

  const all = [...mine, ...LISTINGS];
  const mineIds = new Set(mine.map((l) => l.id));
  const clicks = views.filter((v) => mineIds.has(v.id)).length;
  const keeps = saved.filter((id) => mineIds.has(id)).length;
  const shared = shares.filter((s) => mineIds.has(s.id)).length;
  const fans = follows.includes("me") ? 1 : 0;
  const waiting = threads.filter((t) => mineIds.has(t.listingId) && t.messages.length > 0).length;
  const renew = mine.filter((l) => Date.now() - l.postedAt > WEEK);
  const followedAds = all.filter((l) => follows.includes(l.seller.id) && !hidden.includes(l.id));
  const followedSellers = [...new Map(
    all.filter((l) => follows.includes(l.seller.id)).map((l) => [l.seller.id, l.seller] as const),
  ).values()];
  const masked = hidden
    .map((id) => all.find((l) => l.id === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  function saveProfile(e: FormEvent) {
    e.preventDefault();
    setProfile({ name, phone });
    setSavedProfile(true);
  }

  return (
    <AppShell>
      <div className="mt-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">{tr("navAccount")}</h1>
          <p className="text-sm text-muted">{profile.name || tr("noName")} · {tr("onDevice")}</p>
        </div>
        <Link
          to="/publier"
          search={fresh}
          className="flex size-11 items-center justify-center rounded-full bg-paper text-xl font-semibold"
          aria-label={tr("newAdShort")}
        >
          +
        </Link>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {(
          [
            ["apercu", "overview"],
            ["annonces", "yourAds"],
            ["stats", "stats"],
            ["suivis", "following"],
          ] as const
        ).map(([id, key]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`flex h-10 items-center justify-center rounded-full px-1 text-center text-[11px] font-semibold leading-tight ${tab === id ? "bg-primary text-on-primary" : "bg-paper text-ink"}`}
          >
            {tr(key)}
          </button>
        ))}
      </div>

      <Link
        to="/publier"
        search={fresh}
        className="mt-4 flex h-12 items-center justify-center rounded-xl bg-primary font-semibold text-on-primary"
      >
        {tr("createAd")}
      </Link>

      {tab === "apercu" ? (
        <div className="mt-5">
          <h2 className="text-lg font-semibold">{tr("you")}</h2>
          <form onSubmit={saveProfile} className="mt-3 grid gap-3 rounded-2xl border border-line bg-paper p-4">
            <label className="text-sm font-semibold">
              {tr("shownName")}
              <input
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setSavedProfile(false);
                }}
                className="mt-1 h-12 w-full rounded-xl border border-line px-3"
                placeholder={tr("firstName")}
              />
            </label>
            <label className="text-sm font-semibold">
              WhatsApp
              <input
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setSavedProfile(false);
                }}
                className="mt-1 h-12 w-full rounded-xl border border-line px-3"
                placeholder="+243 81 000 00 00"
              />
            </label>
            {phone && !isReachablePhone(phone) ? (
              <p className="text-sm text-price">{tr("badPhone")}</p>
            ) : null}
            <button type="submit" className="h-11 rounded-xl bg-soft font-semibold text-primary">
              {savedProfile ? tr("acctSaved") : tr("acctSave")}
            </button>
            <p className="text-xs text-muted">{tr("profileHint")}</p>
          </form>

          <h2 className="mt-6 text-lg font-semibold">{tr("acctSettings")}</h2>
          {flags.themes ? <ThemePicker /> : null}
          <ul className="mt-2 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
            {(
              [
                ["/confidentialite", "privacy"],
                ["/alertes", "alerts"],
                ["/aide", "help"],
                ["/conditions", "terms"],
                ["/a-propos", "about"],
              ] as const
            ).map(([to, key]) => (
              <li key={to}>
                <Link to={to} className="flex h-14 items-center justify-between px-4 font-semibold">
                  {tr(key)}
                  <ChevronRight size={18} className="text-muted" />
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-6 text-lg font-semibold">{tr("preview")}</h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Stat n={waiting} label={tr("talksNow")} />
            <Stat n={mine.length} label={tr("adsOnline")} />
            <Stat n={renew.length} label={tr("toRenew")} />
            <Stat n={offers.length} label={tr("offersSent")} />
          </div>
          <h2 className="mt-6 text-lg font-semibold">{tr("talks")}</h2>
          {threads.length === 0 ? (
            <p className="mt-2 text-sm text-muted">{tr("noneTalk")}</p>
          ) : (
            <ul className="mt-2 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
              {threads.map((t) => {
                const listing = all.find((l) => l.id === t.listingId);
                const last = t.messages[t.messages.length - 1];
                return (
                  <li key={t.id}>
                    <Link to="/messages" search={{ t: t.id, d: "" }} className="block p-3">
                      <span className="block font-semibold">{listing?.title ?? tr("adRemoved")}</span>
                      <span className="line-clamp-2 text-sm text-muted">{last?.text ?? tr("noLineSent")}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
          <Link to="/messages" search={inbox} className="mt-3 inline-flex h-11 items-center font-semibold text-primary">
            {tr("openMessages")}
          </Link>
          {offers.length > 0 ? (
            <>
              <h2 className="mt-6 text-lg font-semibold">{tr("offersSent")}</h2>
              <ul className="mt-2 space-y-2">
                {offers.slice(0, 5).map((o) => {
                  const listing = all.find((l) => l.id === o.listingId);
                  return (
                    <li key={o.id} className="rounded-xl border border-line bg-paper p-3 text-sm">
                      <span className="font-semibold">{formatMoney(o.amount, o.currency)}</span>
                      <span className="text-muted"> · {listing?.title ?? tr("adRemoved")}</span>
                      {o.note ? <span className="mt-1 block text-muted">{o.note}</span> : null}
                    </li>
                  );
                })}
              </ul>
            </>
          ) : null}
          <h2 className="mt-6 text-lg font-semibold">{tr("performance")}</h2>
          <p className="text-sm text-muted">{tr("countedHere")}</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Stat n={clicks} label={tr("opens")} />
            <Stat n={keeps} label={tr("saves")} />
            <Stat n={shared} label={tr("sharesN")} />
            <Stat n={fans} label={tr("followers")} />
          </div>
        </div>
      ) : null}

      {tab === "annonces" ? (
        <div className="mt-5">
          {mine.length === 0 ? (
            <div className="mt-8 text-center">
              <p className="text-lg font-semibold">{tr("acctEmpty")}</p>
              <p className="mt-2 text-sm text-muted">{tr("acctEmptyHint")}</p>
              <Link
                to="/publier"
                search={fresh}
                className="mt-6 inline-flex h-12 items-center rounded-full bg-price px-6 font-semibold text-on-primary"
              >
                {tr("postAd")}
              </Link>
            </div>
          ) : (
            <ul className="grid gap-4">
              {mine.map((l) => (
                <li key={l.id} className="rounded-2xl border border-line bg-paper p-3">
                  <ListingCard listing={l} />
                  <p className="mt-2 text-xs text-muted" suppressHydrationWarning>
                    {ago(l.postedAt)}
                    {Date.now() - l.postedAt > WEEK ? ` · ${tr("toRenew")}` : ""}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Link
                      to="/publier"
                      search={{ id: l.id }}
                      className="inline-flex h-10 flex-1 items-center justify-center rounded-xl bg-soft text-sm font-semibold text-primary"
                    >
                      {tr("edit")}
                    </Link>
                    <button
                      type="button"
                      className="h-10 flex-1 rounded-xl bg-mist text-sm font-semibold"
                      onClick={() => {
                        renewListing(l.id);
                        setRenewed(l.id);
                      }}
                    >
                      {renewed === l.id ? tr("renewed") : tr("renew")}
                    </button>
                    {confirmId === l.id ? (
                      <button
                        type="button"
                        className="h-10 flex-1 rounded-xl bg-price text-sm font-semibold text-on-primary"
                        onClick={() => {
                          removeMine(l.id);
                          setConfirmId(null);
                        }}
                      >
                        {tr("confirm")}
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="h-10 flex-1 rounded-xl text-sm font-semibold text-price"
                        onClick={() => setConfirmId(l.id)}
                      >
                        {tr("remove")}
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}

      {tab === "stats" ? (
        <div className="mt-5">
          <h2 className="text-lg font-semibold">{tr("stats")}</h2>
          <ul className="mt-3 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
            <Row icon={<Eye size={18} />} n={clicks} label={tr("opens")} />
            <Row icon={<Bookmark size={18} />} n={keeps} label={tr("saves")} />
            <Row icon={<Share2 size={18} />} n={shared} label={tr("sharesN")} />
            <Row icon={<Users size={18} />} n={fans} label={tr("followers")} />
            <Row icon={<Tag size={18} />} n={mine.length} label={tr("adsOnline")} />
            <Row icon={<MessageCircle size={18} />} n={waiting} label={tr("talks")} />
          </ul>
          <Link to="/" className="mt-4 flex h-12 items-center justify-center rounded-xl bg-mist font-semibold">
            {tr("seeAds")}
          </Link>
        </div>
      ) : null}

      {tab === "suivis" ? (
        <div className="mt-5">
          <h2 className="text-lg font-semibold">{tr("favSellers")}</h2>
          {followedSellers.length === 0 ? (
            <p className="mt-2 text-sm text-muted">{tr("favSellersHint")}</p>
          ) : (
            <ul className="mt-2 space-y-2">
              {followedSellers.map((s) => (
                <li key={s.id} className="rounded-xl border border-line bg-paper p-3">
                  <p className="font-semibold">{s.name}</p>
                  <p className="text-sm text-muted">{s.kind === "professionnel" ? tr("pro") : tr("individual")}</p>
                </li>
              ))}
            </ul>
          )}
          {followedAds.length > 0 ? (
            <ul className="mt-3 grid grid-cols-2 gap-3">
              {followedAds.map((l) => (
                <li key={l.id}>
                  <ListingCard listing={l} />
                </li>
              ))}
            </ul>
          ) : null}
          <h2 className="mt-6 text-lg font-semibold">{tr("hiddenAds")}</h2>
          {masked.length === 0 ? (
            <p className="mt-2 text-sm text-muted">{tr("hiddenHint")}</p>
          ) : (
            <ul className="mt-2 space-y-2">
              {masked.map((l) => (
                <li key={l.id} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-paper p-3">
                  <span className="min-w-0">
                    <span className="block font-semibold">{l.title}</span>
                    <span className="text-sm text-muted">{l.area}</span>
                  </span>
                  <button
                    type="button"
                    className="h-10 shrink-0 rounded-xl bg-soft px-3 text-sm font-semibold text-primary"
                    onClick={() => unhideListing(l.id)}
                  >
                    {tr("showAgain")}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </AppShell>
  );
}

function Stat({ n, label }: { n: number; label: string }) {
  return (
    <div className="rounded-2xl border border-line bg-paper p-4">
      <p className="font-display text-3xl font-semibold">{n}</p>
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}

function Row({ icon, n, label }: { icon: React.ReactNode; n: number; label: string }) {
  return (
    <li className="flex items-center gap-3 px-4 py-3 text-sm font-semibold">
      {icon}
      <span>
        {n} {label}
      </span>
    </li>
  );
}
