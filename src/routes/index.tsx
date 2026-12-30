import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/market/shell";
import { BROWSE, CategoryPlate, ListingCard } from "@/components/market/cards";
import { LISTINGS, filterListings, type SearchFilters } from "@/lib/market/data";
import { useMarket } from "@/lib/market/store";
import { useI18n, type Key } from "@/lib/market/i18n";
import { flags } from "@/lib/market/flags";
import { marketMoment } from "@/lib/market/theme";

export const Route = createFileRoute("/")({ component: Home });

function searchFor(partial: Partial<SearchFilters>): SearchFilters {
  return { q: "", cat: "", prov: "", max: "", etat: "", qui: "", tri: "recent", ...partial };
}

const ARRIVE = [
  ["ob1t", "ob1b"],
  ["ob2t", "ob2b"],
  ["ob3t", "ob3b"],
] as const;

function Arrive() {
  const { tr } = useI18n();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    try {
      if (!localStorage.getItem("tekanakoin-arrive")) setOpen(true);
    } catch {
      /* private mode */
    }
  }, []);

  if (!open) return null;
  const slide = ARRIVE[step] ?? ARRIVE[0];

  function close(post: boolean) {
    try {
      localStorage.setItem("tekanakoin-arrive", "1");
    } catch {
      /* ignore */
    }
    setOpen(false);
    if (post) void navigate({ to: "/publier", search: { id: "" } });
  }

  return (
    <div
      className="fixed inset-0 z-40 flex flex-col bg-paper px-5 pt-8"
      style={{ paddingBottom: "max(2rem, env(safe-area-inset-bottom))" }}
    >
      <button type="button" onClick={() => close(false)} className="ml-auto text-sm font-semibold text-primary">
        {tr("obSkip")}
      </button>
      <p className="mt-8 text-xs font-semibold tracking-wide text-primary uppercase">{step + 1} / 3</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight">{tr(slide[0])}</h2>
      <p className="mt-3 max-w-sm text-base leading-relaxed text-muted">{tr(slide[1])}</p>
      <div className="mt-6 flex gap-2">
        {ARRIVE.map((_, i) => (
          <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-price" : "bg-line"}`} />
        ))}
      </div>
      <div className="mt-auto grid gap-2">
        {step < 2 ? (
          <button
            type="button"
            onClick={() => setStep((current) => current + 1)}
            className="h-12 rounded-xl bg-primary font-semibold text-on-primary"
          >
            {tr("obNext")}
          </button>
        ) : (
          <>
            <button type="button" onClick={() => close(true)} className="h-12 rounded-xl bg-price font-semibold text-on-primary">
              {tr("postAd")}
            </button>
            <button type="button" onClick={() => close(false)} className="h-12 rounded-xl font-semibold text-primary">
              {tr("browse")}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function Home() {
  const mine = useMarket((s) => s.mine);
  const hidden = useMarket((s) => s.hidden);
  const all = [...mine, ...LISTINGS].filter((l) => !hidden.includes(l.id));
  const fresh = filterListings(all, searchFor({}));
  const kinshasa = all.filter((l) => l.province === "Kinshasa").length;
  const { tr } = useI18n();
  const moment = flags.heroDynamic ? marketMoment() : "day";
  const heroTitle =
    moment === "evening" ? "heroEvening" : moment === "late" ? "heroLate" : moment === "weekend" ? "heroWeekend" : "heroTitle";
  const heroSub =
    moment === "evening" ? "heroSubEvening" : moment === "late" ? "heroSubLate" : moment === "weekend" ? "heroSubWeekend" : "heroSub";

  return (
    <AppShell>
      <Arrive />
      <section className="mt-4 rounded-2xl bg-primary px-4 py-5 text-on-primary sm:px-6">
        <p className="text-xs font-semibold tracking-wide text-sun uppercase">{tr("heroKicker")}</p>
        <h1 className="tk-rise mt-1 text-3xl font-bold tracking-tight">{tr(heroTitle)}</h1>
        <p className="mt-1 text-sm text-soft">{tr(heroSub)}</p>
        <p className="mt-3 text-sm">
          {kinshasa >= 1 ? `${kinshasa} ${tr("adsKin")}` : tr("beFirst")}
        </p>
        <Link
          to="/publier"
          search={{ id: "" }}
          className="mt-4 inline-flex h-12 items-center rounded-xl bg-price px-4 text-sm font-semibold text-on-primary"
        >
          {tr("postAd")}
        </Link>
      </section>

      <section className="mt-6">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-base font-semibold">{tr("browse")}</h2>
          <Link to="/recherche" search={searchFor({})} className="text-sm font-medium text-primary">
            {tr("seeAll")}
          </Link>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {BROWSE.map((cat) => (
            <Link
              key={cat.id}
              to="/recherche"
              search={searchFor({ cat: cat.id })}
              className="block"
            >
              <CategoryPlate id={cat.id} label={tr(`cat_${cat.id}` as Key)} />
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">{tr("recent")}</h2>
        <p className="mt-0.5 text-sm text-muted">
          {fresh.length} {tr("ads")} · {tr("people")}
        </p>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {fresh.map((listing) => (
            <li key={listing.id}>
              <ListingCard listing={listing} />
            </li>
          ))}
        </ul>
      </section>
    </AppShell>
  );
}
