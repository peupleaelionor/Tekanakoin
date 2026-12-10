import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Bell, Heart, House, MessageCircle, Plus } from "lucide-react";
import { useEffect, type FormEvent, type ReactNode } from "react";
import { hydrateMarket, useMarket } from "@/lib/market/store";
import type { SearchFilters } from "@/lib/market/data";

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
  const saved = useMarket((s) => s.saved.length);
  const threads = useMarket((s) => s.threads.length);
  const views = useMarket((s) => s.views);
  const seen = useMarket((s) => s.alertsSeenAt);
  const latestView = views[0]?.at ?? 0;
  const bell = latestView > seen;
  const nav = useNavigate();

  useEffect(() => {
    hydrateMarket();
  }, []);

  function onSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const q = String(data.get("q") ?? "").trim();
    void nav({ to: "/recherche", search: { ...emptySearch, q } });
  }

  return (
    <div className="min-h-screen bg-mist text-ink">
      <header className="sticky top-0 z-30 border-b border-line bg-paper">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="Tekanakoin, accueil">
            <img src="/icon.svg" alt="" className="size-9 rounded-lg" />
            <span className="hidden font-display text-lg font-semibold tracking-tight sm:inline">Tekanakoin</span>
          </Link>
          <form onSubmit={onSearch} className="relative min-w-0 flex-1">
            <label className="sr-only" htmlFor="q-header">
              Rechercher une annonce
            </label>
            <input
              id="q-header"
              key={query}
              name="q"
              defaultValue={query}
              placeholder="Rechercher"
              className="h-12 w-full rounded-full border border-line bg-mist pr-20 pl-4 text-sm outline-none focus:border-primary focus:bg-paper"
            />
            <button
              type="submit"
              className="absolute top-1 right-1 h-10 rounded-full bg-primary px-3 text-sm font-semibold text-on-primary"
            >
              Voir
            </button>
          </form>
          <Link
            to="/alertes"
            aria-label="Notifications"
            className="relative flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-mist"
          >
            <Bell size={20} />
            {bell ? <span className="absolute top-2 right-2 size-2 rounded-full bg-price" /> : null}
          </Link>
        </div>
      </header>
      <div className="mx-auto w-full max-w-6xl px-4 pb-36">
        {children}
        <footer className="mt-10 border-t border-line pt-5 text-sm text-muted">
          <p className="font-semibold text-ink">Tekanakoin</p>
          <p className="mt-1">Annonces dans les 26 provinces. Développé par MabeleGroup.</p>
          <nav className="mt-3 flex flex-wrap gap-x-4 gap-y-2 font-semibold">
            <Link to="/a-propos" className="text-primary">À propos</Link>
            <Link to="/aide" className="text-primary">Aide</Link>
            <Link to="/conditions" className="text-primary">Conditions</Link>
            <Link to="/confidentialite" className="text-primary">Confidentialité</Link>
          </nav>
        </footer>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto grid max-w-lg grid-cols-5 px-2 py-1">
          <Tab to="/" label="Accueil" active={path === "/"} icon={<House size={22} />} />
          <Tab
            to="/favoris"
            label="Favoris"
            active={path === "/favoris"}
            icon={<Heart size={22} />}
            count={saved}
          />
          {path.startsWith("/publier") ? (
            <span className="flex min-h-12 flex-col items-center justify-center gap-0.5 text-xs font-semibold text-primary">
              <Plus size={22} />
              Déposer
            </span>
          ) : (
            <Link
              to="/publier"
              search={freshListing}
              className="-mt-4 flex flex-col items-center gap-0.5"
              aria-label="Déposer une annonce"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-primary text-on-primary shadow-md">
                <Plus size={26} />
              </span>
              <span className="text-xs font-semibold text-primary">Déposer</span>
            </Link>
          )}
          <Tab
            to="/messages"
            label="Messages"
            active={path.startsWith("/messages")}
            icon={<MessageCircle size={22} />}
            count={threads}
            search={inboxSearch}
          />
          <Tab to="/compte" label="Compte" active={path === "/compte"} icon={<UserMark />} />
        </div>
      </nav>
    </div>
  );
}

function UserMark() {
  return (
    <span className="flex size-6 items-center justify-center rounded-full bg-soft text-xs font-bold text-primary">
      T
    </span>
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
  to: "/" | "/favoris" | "/messages" | "/compte";
  label: string;
  active: boolean;
  icon: ReactNode;
  count?: number;
  search?: { t: string; d: string };
}) {
  if (to === "/messages" && search) {
    return (
      <Link
        to="/messages"
        search={search}
        className={`relative flex min-h-12 flex-col items-center justify-center gap-0.5 text-xs font-medium ${active ? "text-primary" : "text-muted"}`}
      >
        {icon}
        {label}
        {count > 0 ? (
          <span className="absolute top-0 right-2 min-w-4 rounded-full bg-price px-1 text-center text-xs font-bold text-on-primary">
            {count > 9 ? "9+" : count}
          </span>
        ) : null}
      </Link>
    );
  }
  return (
    <Link
      to={to === "/messages" ? "/" : to}
      className={`relative flex min-h-12 flex-col items-center justify-center gap-0.5 text-xs font-medium ${active ? "text-primary" : "text-muted"}`}
    >
      {icon}
      {label}
      {count > 0 ? (
        <span className="absolute top-0 right-2 min-w-4 rounded-full bg-price px-1 text-center text-xs font-bold text-on-primary">
          {count > 9 ? "9+" : count}
        </span>
      ) : null}
    </Link>
  );
}
