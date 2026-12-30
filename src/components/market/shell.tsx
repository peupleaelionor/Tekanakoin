import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Bell, ChevronDown, Heart, MessageSquare, Plus, Search, User } from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { BROWSE } from "@/components/market/cards";
import { LISTINGS, PROVINCES, categoryLabel, type SearchFilters } from "@/lib/market/data";
import { searchListings } from "@/lib/market/find";
import { hydrateMarket, useMarket } from "@/lib/market/store";
import { hydrateLang, LANGS, useI18n, type Key } from "@/lib/market/i18n";
import { flags } from "@/lib/market/flags";
import { hydrateTheme, tap } from "@/lib/market/theme";

const emptySearch: SearchFilters = { q: "", cat: "", prov: "", max: "", etat: "", qui: "", tri: "recent" };
const inboxSearch = { t: "", d: "" };
const freshListing = { id: "" };

function usePath() {
  return useRouterState({ select: (s) => s.location.pathname });
}

export function AppShell({
  children,
  query = "",
}: {
  children: ReactNode;
  query?: string;
}) {
  const path = usePath();
  const threads = useMarket((s) => s.threads.length);
  const noteCount = useMarket((s) => s.views.filter((v) => v.at > s.alertsSeenAt).length);
  const nav = useNavigate();
  const home = path === "/";
  const { tr, lang, setLang } = useI18n();

  useEffect(() => {
    hydrateMarket();
    hydrateLang();
    if (flags.themes) hydrateTheme();
  }, []);

  function onSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const q = String(data.get("q") ?? "").trim();
    const prov = String(data.get("prov") ?? "");
    void nav({ to: "/recherche", search: { ...emptySearch, q, prov } });
  }

  return (
    <div className="min-h-screen bg-mist text-ink">
      <header className="sticky top-0 z-30 border-b border-line bg-paper">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-3 sm:px-4">
          <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="Tekanakoin, accueil">
            <img src="/icon.svg" alt="" className="size-9" />
            <span className="font-display text-lg font-bold tracking-tight">Tekanakoin</span>
          </Link>

          <SearchForm onSearch={onSearch} query={query} className="hidden min-w-0 flex-1 md:flex" idPrefix="desk" />

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <div className="flex rounded-full bg-soft p-0.5 text-[11px] font-bold" role="group" aria-label="Lokota">
              {LANGS.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`h-7 rounded-full px-2 uppercase ${lang === code ? "bg-primary text-on-primary" : "text-primary"}`}
                >
                  {code}
                </button>
              ))}
            </div>
            <Link
              to="/messages"
              search={inboxSearch}
              aria-label="Messages"
              className="relative flex size-11 items-center justify-center rounded-lg text-muted"
            >
              <MessageSquare size={20} />
              {threads > 0 ? (
                <span className="absolute top-1 right-1 min-w-4 rounded-full bg-price px-1 text-center text-xs font-bold text-on-primary">
                  {threads > 9 ? "9+" : threads}
                </span>
              ) : null}
            </Link>
            <Link
              to="/alertes"
              aria-label={tr("alerts")}
              className="relative flex size-11 items-center justify-center rounded-lg text-primary"
            >
              <Bell size={20} />
              {noteCount > 0 ? (
                <span className="absolute top-1 right-1 min-w-4 rounded-full bg-price px-1 text-center text-xs font-bold text-on-primary">
                  {noteCount > 9 ? "9+" : noteCount}
                </span>
              ) : null}
            </Link>
          </div>
        </div>

        <SearchForm onSearch={onSearch} query={query} className="flex gap-2 border-t border-line px-3 py-2 md:hidden" idPrefix="mob" />

        {home ? (
          <div className="flex gap-2 overflow-x-auto border-t border-line px-4 py-2.5 no-scrollbar">
            <Link
              to="/"
              className="shrink-0 rounded-full bg-primary px-3.5 py-1.5 text-sm font-medium text-on-primary"
            >
              {tr("all")}
            </Link>
            {BROWSE.map((item) => (
              <Link
                key={item.id}
                to="/recherche"
                search={{ ...emptySearch, cat: item.id }}
                className="shrink-0 rounded-full bg-mist px-3.5 py-1.5 text-sm font-medium text-ink"
              >
                {tr(`chip_${item.id}` as Key)}
              </Link>
            ))}
          </div>
        ) : null}
      </header>

      <div className="mx-auto w-full max-w-6xl px-3 pb-36 sm:px-4">
        {children}
        <footer className="mt-10 border-t border-line pt-5 text-sm text-muted">
          <p className="font-semibold text-ink">Tekanakoin</p>
          <p className="mt-1">{tr("footerLine")}</p>
          <nav className="mt-3 flex flex-wrap gap-x-4 gap-y-2 font-semibold">
            <Link to="/a-propos" className="text-primary">{tr("about")}</Link>
            <Link to="/aide" className="text-primary">{tr("help")}</Link>
            <Link to="/conditions" className="text-primary">{tr("terms")}</Link>
            <Link to="/confidentialite" className="text-primary">{tr("privacy")}</Link>
            <Link to="/favoris" className="text-primary">{tr("navFav")}</Link>
            <Link to="/alertes" className="text-primary">{tr("alerts")}</Link>
          </nav>
        </footer>
      </div>

      <nav
        className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="mx-auto grid h-16 max-w-lg grid-cols-5 items-end px-1 pb-1">
          <Tab to="/recherche" label={tr("navSearch")} active={path.startsWith("/recherche")} icon={<Search size={20} />} search={emptySearch} />
          <Tab to="/messages" label={tr("navMessages")} active={path.startsWith("/messages")} icon={<MessageSquare size={20} />} search={inboxSearch} count={threads} />
          <Link
            to="/publier"
            search={freshListing}
            aria-label={tr("postAd")}
            onClick={() => {
              if (flags.haptics) tap("light");
            }}
            className="-mt-6 flex flex-col items-center gap-0.5 text-xs font-semibold text-primary"
          >
            <span
              className={`flex size-12 items-center justify-center rounded-full bg-price text-on-primary shadow-md ring-4 ring-paper sm:size-14 ${flags.kotyaBreath ? "tk-breath" : ""} ${threads > 0 ? "tk-hot" : ""}`}
            >
              <Plus size={24} strokeWidth={2.4} />
            </span>
            {tr("navDeposit")}
          </Link>
          <Tab to="/favoris" label={tr("navFav")} active={path.startsWith("/favoris")} icon={<Heart size={20} />} />
          <Tab to="/compte" label={tr("navAccount")} active={path === "/compte"} icon={<User size={20} />} />
        </div>
      </nav>
    </div>
  );
}

function SearchForm({
  onSearch,
  query,
  className,
  idPrefix,
}: {
  onSearch: (e: FormEvent<HTMLFormElement>) => void;
  query: string;
  className: string;
  idPrefix: string;
}) {
  const { tr } = useI18n();
  const mine = useMarket((s) => s.mine);
  const hidden = useMarket((s) => s.hidden);
  const [text, setText] = useState(query);
  const [prov, setProv] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setText(query);
  }, [query]);

  const hits = useMemo(() => {
    if (text.trim().length < 2) return [];
    const all = [...mine, ...LISTINGS].filter((l) => !hidden.includes(l.id) && (!prov || l.province === prov));
    return searchListings(all, text, categoryLabel).slice(0, 5);
  }, [text, prov, mine, hidden]);

  return (
    <form onSubmit={onSearch} className={className}>
      <div className="relative min-w-0 flex-1">
        <label className="sr-only" htmlFor={`${idPrefix}-q`}>
          Que recherchez-vous ?
        </label>
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
        <input
          id={`${idPrefix}-q`}
          name="q"
          type="search"
          value={text}
          placeholder={tr("searchPh")}
          autoComplete="off"
          onChange={(e) => {
            setText(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            window.setTimeout(() => setOpen(false), 160);
          }}
          className="h-12 w-full rounded-xl border border-line bg-paper pr-3 pl-10 text-base outline-none focus:border-primary md:bg-mist md:text-sm md:focus:bg-paper"
        />
        {open && text.trim().length >= 2 ? (
          <ul className="absolute top-full right-0 left-0 z-40 mt-1 overflow-hidden rounded-xl border border-line bg-paper shadow-md">
            {hits.length === 0 ? (
              <li className="px-3 py-3 text-sm text-muted">{tr("nothingFor")} « {text.trim()} ».</li>
            ) : (
              hits.map((listing) => (
                <li key={listing.id}>
                  <Link
                    to="/annonce/$id"
                    params={{ id: listing.id }}
                    className="flex items-center gap-2 px-2 py-2 hover:bg-mist"
                    onMouseDown={(e) => e.preventDefault()}
                  >
                    {listing.photos[0] ? (
                      <img src={listing.photos[0]} alt="" className="size-10 rounded-lg object-cover" />
                    ) : (
                      <span className="size-10 rounded-lg bg-mist" />
                    )}
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">{listing.title}</span>
                      <span className="block truncate text-xs text-muted">
                        {listing.area === listing.province ? listing.province : `${listing.area}, ${listing.province}`}
                      </span>
                    </span>
                  </Link>
                </li>
              ))
            )}
          </ul>
        ) : null}
      </div>
      <div className="relative w-[34%] shrink-0 md:w-40">
        <label className="sr-only" htmlFor={`${idPrefix}-prov`}>
          {tr("province")}
        </label>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-2 size-4 -translate-y-1/2 text-muted" />
        <select
          id={`${idPrefix}-prov`}
          name="prov"
          value={prov}
          onChange={(e) => setProv(e.target.value)}
          className="h-12 w-full appearance-none rounded-xl border border-line bg-paper pr-7 pl-3 text-sm font-semibold"
        >
          <option value="">{tr("rdc")}</option>
          {PROVINCES.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>
    </form>
  );
}

function Tab({
  to,
  label,
  active,
  icon,
  count = 0,
  search,
}: {
  to: "/recherche" | "/messages" | "/compte" | "/favoris";
  label: string;
  active: boolean;
  icon: ReactNode;
  count?: number;
  search?: SearchFilters | { t: string; d: string };
}) {
  const className = `relative flex flex-col items-center gap-0.5 pb-1 text-xs font-medium ${active ? "text-primary" : "text-muted"}`;
  const badge =
    count > 0 ? (
      <span className="absolute -top-1 right-3 min-w-4 rounded-full bg-price px-1 text-center text-xs font-bold text-on-primary">
        {count > 9 ? "9+" : count}
      </span>
    ) : null;
  if (to === "/messages") {
    return (
      <Link to="/messages" search={search as { t: string; d: string }} className={className}>
        {icon}
        {label}
        {badge}
      </Link>
    );
  }
  if (to === "/recherche") {
    return (
      <Link to="/recherche" search={search as SearchFilters} className={className}>
        {icon}
        {label}
        {badge}
      </Link>
    );
  }
  if (to === "/favoris") {
    return (
      <Link to="/favoris" className={className}>
        {icon}
        {label}
        {badge}
      </Link>
    );
  }
  return (
    <Link to="/compte" className={className}>
      {icon}
      {label}
      {badge}
    </Link>
  );
}
