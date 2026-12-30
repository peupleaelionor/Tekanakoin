import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import {
  Bell,
  Bookmark,
  ChevronLeft,
  MessageCircle,
  Phone,
  Share2,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { AppShell } from "@/components/market/shell";
import { ListingCard, PriceBlock } from "@/components/market/cards";
import { PlaceMap } from "@/components/market/place-map";
import { PromptChips } from "@/components/market/prompts";
import { LISTINGS } from "@/lib/market/data";
import { ago, formatMoney, formatPhone, isReachablePhone, otherMoney, phoneLine, waDigits } from "@/lib/market/format";
import { hourStart, kinHour, misoFare, nextIsFree } from "@/lib/market/miso";
import { badgeLabel, phrase, safetyLines, useI18n, type Key } from "@/lib/market/i18n";
import { osmHref, placeFor, placeLabel, sameNeighborhood } from "@/lib/market/places";
import { draftWarning, messagePrompts, offerNotes } from "@/lib/market/prompts";
import {
  addAlert,
  askMiso,
  hideListing,
  openThread,
  recordShare,
  recordView,
  sendOffer,
  toggleFollow,
  toggleSave,
  unhideListing,
  useMarket,
} from "@/lib/market/store";
import type { Listing, MisoAsk, Thread } from "@/lib/market/types";

export const Route = createFileRoute("/annonce/$id")({ component: AnnoncePage });

function findListing(id: string, mine: Listing[], hidden: string[]) {
  if (hidden.includes(id)) return undefined;
  return [...mine, ...LISTINGS].find((l) => l.id === id);
}

function stateKey(condition: string): Key {
  if (condition === "Neuf") return "stateNew";
  if (condition === "Comme neuf") return "stateLike";
  if (condition === "À réviser") return "stateFix";
  return "stateGood";
}

function AnnoncePage() {
  const { id } = Route.useParams();
  const { tr } = useI18n();
  const mine = useMarket((s) => s.mine);
  const hidden = useMarket((s) => s.hidden);
  const listing = findListing(id, mine, hidden);
  useEffect(() => {
    if (listing) recordView(listing.id);
  }, [listing]);

  if (!listing) {
    const masked = hidden.includes(id);
    return (
      <AppShell>
        <p className="mt-10 text-center font-semibold">{masked ? tr("masked") : tr("gone")}</p>
        <p className="mt-2 text-center text-sm text-muted">{masked ? tr("maskedHint") : tr("goneHint")}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {masked ? (
            <button
              type="button"
              onClick={() => unhideListing(id)}
              className="h-11 rounded-xl bg-primary px-4 font-semibold text-on-primary"
            >
              {tr("showAgain")}
            </button>
          ) : null}
          <Link to="/" className="inline-flex h-11 items-center font-semibold text-primary">
            {tr("backAds")}
          </Link>
        </div>
      </AppShell>
    );
  }

  return <Detail listing={listing} />;
}

function Detail({ listing }: { listing: Listing }) {
  const { tr, lang } = useI18n();
  const saved = useMarket((s) => s.saved.includes(listing.id));
  const owns = useMarket((s) => s.mine.some((item) => item.id === listing.id));
  const miso = useMarket((s) => s.miso ?? []);
  const threads = useMarket((s) => s.threads);
  const followed = useMarket((s) => s.follows.includes(listing.seller.id));
  const hidden = useMarket((s) => s.hidden);
  const [offerOpen, setOfferOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [hideAsk, setHideAsk] = useState(false);
  const [reason, setReason] = useState<"scam" | "sold" | "photo">("scam");
  const [note, setNote] = useState("");
  const [amount, setAmount] = useState(listing.price != null ? String(listing.price) : "");
  const [draft, setDraft] = useState("");
  const [block, setBlock] = useState("");
  const [flash, setFlash] = useState("");
  const [shareOpen, setShareOpen] = useState(false);
  const [qr, setQr] = useState("");
  const line = phoneLine(listing.seller.phone);
  const prompts = messagePrompts(listing, lang);
  const notes = offerNotes(listing, lang);
  const pool = [...useMarket((s) => s.mine), ...LISTINGS].filter((l) => !hidden.includes(l.id));
  const others = pool.filter((l) => l.category === listing.category && l.id !== listing.id);
  const around = pool.filter((l) => sameNeighborhood(listing, l)).slice(0, 4);
  const spot = placeFor(listing);
  const navigate = useNavigate();
  const router = useRouter();
  const other = listing.price != null ? otherMoney(listing.price, listing.currency) : null;
  const reachable = isReachablePhone(listing.seller.phone);

  async function openShare() {
    const data = await QRCode.toDataURL(window.location.href, {
      margin: 1,
      width: 280,
      color: { dark: "#111827", light: "#ffffff" },
    });
    setQr(data);
    setShareOpen(true);
  }

  async function share() {
    const url = window.location.href;
    const text = `${listing.title} — Tekanakoin`;
    if (navigator.share) {
      try {
        await navigator.share({ title: listing.title, text, url });
        recordShare(listing.id);
        setFlash(tr("shareSent"));
        return;
      } catch {
        setFlash(tr("shareCancel"));
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      recordShare(listing.id);
      setFlash(tr("linkCopied"));
    } catch {
      setFlash(tr("copyBar"));
    }
  }

  function alertMe() {
    const added = addAlert({
      q: listing.title.split(" ").slice(0, 3).join(" "),
      category: listing.category,
      province: listing.province,
    });
    setFlash(added ? tr("alertOn") : tr("alertHave"));
  }

  return (
    <AppShell>
      <div className="mt-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            if (router.history.canGoBack()) router.history.back();
            else void navigate({ to: "/" });
          }}
          className="flex size-11 items-center justify-center rounded-full bg-paper"
          aria-label={tr("back")}
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          className="h-11 rounded-full bg-paper px-4 text-sm font-semibold"
          onClick={() => setHideAsk(true)}
        >
          {tr("more")}
        </button>
      </div>

      <Gallery photos={listing.photos} title={listing.title} />

      <div className="mt-4 flex flex-wrap gap-2">
        {listing.badges.map((b) => (
          <span key={b} className="rounded-md bg-sun px-2 py-0.5 text-xs font-bold text-ink">
            {badgeLabel(lang, b)}
          </span>
        ))}
        <span className="rounded-md bg-soft px-2 py-0.5 text-xs font-semibold text-primary">
          {tr(`cat_${listing.category}` as Key)}
        </span>
      </div>

      <h1 className="mt-3 text-2xl font-semibold">{listing.title}</h1>
      <div className="mt-2">
        <PriceBlock listing={listing} size="hero" />
        {other ? (
          <p className="mt-1 text-sm text-muted">
            {phrase(lang, "approxRate", { money: formatMoney(other.amount, other.currency) })}
          </p>
        ) : (
          <p className="mt-1 text-sm text-muted">{tr("priceAfter")}</p>
        )}
        {listing.negotiable && listing.price != null ? (
          <p className="text-sm font-medium text-ink">{tr("talkABit")}</p>
        ) : null}
      </div>

      <section className="mt-4">
        <div className="mb-2 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">{tr("onMap")}</h2>
            <p className="text-sm text-muted">{placeLabel(listing)}</p>
          </div>
          <a className="shrink-0 text-sm font-semibold text-primary" href={osmHref(spot)} target="_blank" rel="noreferrer">
            {tr("enlarge")}
          </a>
        </div>
        <PlaceMap
          pins={[
            {
              id: listing.id,
              lat: spot.lat,
              lng: spot.lng,
              zoom: spot.zoom,
              title: listing.title,
              subtitle: placeLabel(listing),
            },
          ]}
        />
        <p className="mt-2 text-xs text-muted">
          {spot.precision === "ville" ? tr("pinCity") : tr("pinArea")}
        </p>
      </section>
      <p className="mt-1 text-xs text-muted" suppressHydrationWarning>
        {ago(listing.postedAt)} · {tr(stateKey(listing.condition))}
      </p>

      <button
        type="button"
        onClick={() => {
          setBlock("");
          setContactOpen(true);
        }}
        className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-on-primary"
      >
        <MessageCircle size={18} /> {tr("contact")}
      </button>

      <div className="mt-4 grid grid-cols-4 gap-2 text-center">
        <Round icon={<Bell size={18} />} label={tr("alertBtn")} onClick={alertMe} />
        <Round icon={<MessageCircle size={18} />} label={tr("offerBtn")} onClick={() => { setBlock(""); setOfferOpen(true); }} />
        <Round icon={<Share2 size={18} />} label={tr("shareBtn")} onClick={() => void openShare()} />
        <Round
          icon={<Bookmark size={18} className={saved ? "fill-primary text-primary" : ""} />}
          label={saved ? tr("kept") : tr("keep")}
          onClick={() => {
            toggleSave(listing.id);
            setFlash(saved ? tr("unsavedFlash") : tr("savedFlash"));
          }}
        />
      </div>
      {flash ? (
        <p role="status" className="mt-3 text-sm font-semibold text-primary">
          {flash}
        </p>
      ) : null}

      {owns ? (
        <MisoCard
          listingId={listing.id}
          area={listing.area}
          miso={miso}
          threads={threads}
          onAsk={() => askMiso(listing)}
        />
      ) : null}

      <section className="mt-5 rounded-2xl border border-line bg-soft p-4">
        <p className="flex items-center gap-2 font-display font-semibold text-primary">
          <ShieldCheck size={18} /> {tr("beforePay")}
        </p>
        <ul className="mt-2 space-y-1 text-sm">
          {safetyLines(lang, listing.category).map((line) => (
            <li key={line}>{line}</li>
          ))}
          <li>{tr("siteTakesNone")}</li>
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-semibold">{tr("description")}</h2>
        <p className="mt-2 whitespace-pre-line text-sm">{listing.description}</p>
      </section>

      {listing.details && listing.details.length > 0 ? (
        <section className="mt-6">
          <h2 className="text-lg font-semibold">{tr("details")}</h2>
          <dl className="mt-2 divide-y divide-line rounded-xl border border-line bg-paper">
            {listing.details.map((d) => (
              <div key={d.label} className="flex items-start justify-between gap-4 px-4 py-3 text-sm">
                <dt className="text-muted">{d.label}</dt>
                <dd className="text-right font-semibold">{d.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <section className="mt-6 rounded-2xl border border-line bg-paper p-4">
        <h2 className="text-lg font-semibold">{tr("seller")}</h2>
        <div className="mt-3 flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-full bg-soft font-display text-lg font-bold text-primary">
            {listing.seller.name.slice(0, 1)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-semibold">{listing.seller.name}</p>
            <p className="text-sm text-muted">
              {listing.seller.kind === "professionnel" ? tr("pro") : tr("individual")}
              {" · "}
              {listing.area === listing.province ? listing.province : listing.area}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              toggleFollow(listing.seller.id);
              setFlash(followed ? tr("unfollowedFlash") : tr("followedFlash"));
            }}
            className="h-10 rounded-full border border-line px-4 text-sm font-semibold"
          >
            {followed ? tr("followedBtn") : tr("followBtn")}
          </button>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-mist px-3 py-3">
          <div className="min-w-0">
            <p className="flex items-center gap-1 text-xs text-muted">
              <Phone size={14} /> {tr("phone")}
            </p>
            <p className="font-display text-lg font-semibold tracking-wide">{formatPhone(listing.seller.phone)}</p>
            {line ? (
              <p className="text-xs font-semibold text-primary">
                {line.wallet ? `${line.label} · ${line.wallet}` : line.label}
              </p>
            ) : null}
            <p className="text-xs text-muted">
              {reachable ? tr("callWa") : tr("writeHere")}
            </p>
          </div>
          <button
            type="button"
            className="h-11 shrink-0 rounded-full border border-line bg-paper px-4 text-sm font-semibold"
            onClick={() => {
              const shown = formatPhone(listing.seller.phone);
              void navigator.clipboard.writeText(shown).then(
                () => setFlash(tr("copied")),
                () => setFlash(shown),
              );
            }}
          >
            {tr("copy")}
          </button>
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-semibold">{tr("paySection")}</h2>
        <p className="mt-1 text-sm text-muted">{tr("payHint")}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {listing.pay.map((p) => (
            <span key={p} className="rounded-full border border-line bg-paper px-3 py-1 text-sm font-medium">
              {tr(p === "place" ? "payPlace" : p === "airtel" ? "payAirtel" : p === "orange" ? "payOrange" : "payMpesa")}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-semibold">{tr("nearSearch")}</h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {listing.similar.map((s) => (
            <Link
              key={s}
              to="/recherche"
              search={{ q: s, cat: "", prov: listing.province, max: "", etat: "", qui: "", tri: "recent" }}
              className="rounded-full bg-paper px-3 py-2 text-sm font-semibold ring-1 ring-line"
            >
              {s}
            </Link>
          ))}
        </div>
      </section>

      {around.length > 0 ? (
        <section className="mt-6">
          <h2 className="text-lg font-semibold">{tr("inArea")}</h2>
          <p className="mt-1 text-sm text-muted">{placeFor(around[0]).name}</p>
          <ul className="mt-3 grid grid-cols-2 gap-3">
            {around.map((l) => (
              <li key={l.id}>
                <ListingCard listing={l} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {others.length > 0 ? (
        <section className="mt-6">
          <h2 className="text-lg font-semibold">{tr("sameCat")}</h2>
          <ul className="mt-3 grid grid-cols-2 gap-3">
            {others.slice(0, 4).map((l) => (
              <li key={l.id}>
                <ListingCard listing={l} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {shareOpen ? (
        <Sheet onClose={() => setShareOpen(false)} title={tr("shareTitle")}>
          {qr ? <img src={qr} alt="" className="mx-auto size-52 rounded-xl border border-line bg-paper" /> : null}
          <p className="mt-3 text-center text-sm text-muted">{tr("shareHint")}</p>
          <div className="mt-4 grid gap-2">
            <button type="button" className="h-12 rounded-xl bg-primary font-semibold text-on-primary" onClick={() => void share()}>
              {tr("sendLink")}
            </button>
            <button
              type="button"
              className="h-12 rounded-xl border border-line font-semibold"
              onClick={() => {
                void navigator.clipboard.writeText(window.location.href).then(
                  () => setFlash(tr("linkCopied")),
                  () => setFlash(window.location.href),
                );
                recordShare(listing.id);
              }}
            >
              {tr("copyLink")}
            </button>
          </div>
        </Sheet>
      ) : null}

      {contactOpen ? (
        <Sheet onClose={() => setContactOpen(false)} title={tr("contact")}>
          <p className="font-display text-lg font-semibold">{formatPhone(listing.seller.phone)}</p>
          <p className="text-sm text-muted">
            {phrase(lang, "writeTo", { name: listing.seller.name })} {tr("nothingLeaves")}
          </p>
          <div className="mt-3">
            <PromptChips prompts={prompts} current={draft} onPick={setDraft} />
          </div>
          <label className="mt-3 block text-sm font-semibold">
            {tr("yourText")}
            <textarea
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                setBlock("");
              }}
              rows={3}
              className="mt-1 w-full rounded-xl border border-line p-3 text-base"
              placeholder={tr("orWrite")}
            />
          </label>
          <div className="mt-4 grid gap-2">
            {reachable ? (
              <a
                className="flex h-12 items-center justify-center rounded-xl bg-primary font-semibold text-on-primary"
                href={`https://wa.me/${waDigits(listing.seller.phone)}?text=${encodeURIComponent(draft.trim() || phrase(lang, "waHello", { title: listing.title }))}`}
                target="_blank"
                rel="noreferrer"
              >
                {tr("openWa")}
              </a>
            ) : null}
            <button
              type="button"
              className={`h-12 rounded-xl font-semibold ${reachable ? "border border-line bg-paper text-ink" : "bg-primary text-on-primary"}`}
              onClick={() => {
                const warn = draftWarning(draft, lang);
                if (warn) {
                  setBlock(warn);
                  return;
                }
                const tid = openThread(listing.id);
                setContactOpen(false);
                void navigate({ to: "/messages", search: { t: tid, d: draft.trim() } });
              }}
            >
              {tr("stayMessages")}
            </button>
          </div>
          {block ? <p className="mt-3 text-sm font-semibold text-price">{block}</p> : null}
          <p className="mt-3 text-xs text-muted">{tr("meetSafe")}</p>
        </Sheet>
      ) : null}

      {hideAsk ? (
        <Sheet onClose={() => setHideAsk(false)} title={tr("reportTitle")}>
          <p className="text-sm">{tr("reportLead")}</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {(
              [
                ["scam", "reasonScam"],
                ["sold", "reasonSold"],
                ["photo", "reasonPhoto"],
              ] as const
            ).map(([id, key]) => (
              <button
                key={id}
                type="button"
                onClick={() => setReason(id)}
                className={`h-11 rounded-full px-2 text-xs font-semibold ${reason === id ? "bg-primary text-on-primary" : "bg-mist text-ink"}`}
              >
                {tr(key)}
              </button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => setHideAsk(false)} className="h-12 rounded-xl bg-mist font-semibold">
              {tr("cancel")}
            </button>
            <button
              type="button"
              onClick={() => {
                hideListing(listing.id, reason);
                setHideAsk(false);
              }}
              className="h-12 rounded-xl bg-price font-semibold text-on-primary"
            >
              {tr("hide")}
            </button>
          </div>
        </Sheet>
      ) : null}

      {offerOpen ? (
        <Sheet onClose={() => setOfferOpen(false)} title={tr("offerTitle")}>
          <form
            className="grid gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              const value = Number(amount);
              if (!Number.isFinite(value) || value <= 0) {
                setBlock(tr("needAmount"));
                return;
              }
              const warn = draftWarning(note, lang);
              if (warn) {
                setBlock(warn);
                return;
              }
              const tid = sendOffer(listing.id, value, listing.currency, note);
              setOfferOpen(false);
              setBlock("");
              void navigate({ to: "/messages", search: { t: tid, d: "" } });
            }}
          >
            <label className="text-sm font-semibold">
              {tr("amount")} ({listing.currency === "USD" ? "$" : "FC"})
              <input
                name="amount"
                inputMode="numeric"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="mt-1 h-12 w-full rounded-xl border border-line px-3 text-base"
              />
            </label>
            {listing.price != null ? (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className="h-10 rounded-full bg-mist px-3 text-sm font-semibold"
                  onClick={() => setAmount(String(listing.price))}
                >
                  {tr("shownPrice")}
                </button>
                <button
                  type="button"
                  className="h-10 rounded-full bg-mist px-3 text-sm font-semibold"
                  onClick={() => setAmount(String(Math.max(1, Math.round((listing.price ?? 0) * 0.9))))}
                >
                  {tr("less10")}
                </button>
              </div>
            ) : null}
            <label className="text-sm font-semibold">
              {tr("message")}
              <textarea
                value={note}
                onChange={(e) => {
                  setNote(e.target.value);
                  setBlock("");
                }}
                rows={3}
                className="mt-1 w-full rounded-xl border border-line p-3 text-base"
                placeholder={tr("passToday")}
              />
            </label>
            <PromptChips prompts={notes} current={note} onPick={setNote} />
            {block ? <p className="text-sm font-semibold text-price">{block}</p> : null}
            <button type="submit" className="h-12 rounded-xl bg-primary font-semibold text-on-primary">
              {tr("sendOffer")}
            </button>
          </form>
        </Sheet>
      ) : null}
    </AppShell>
  );
}

function MisoCard({
  listingId,
  area,
  miso,
  threads,
  onAsk,
}: {
  listingId: string;
  area: string;
  miso: MisoAsk[];
  threads: Thread[];
  onAsk: () => void;
}) {
  const { tr, lang } = useI18n();
  const start = hourStart();
  const held = miso.find((item) => item.listingId === listingId && item.start === start);
  const free = held?.free ?? nextIsFree(listingId, miso, threads);
  const hour = String(kinHour());
  const money = formatMoney(held ? held.priceFc : free ? 0 : misoFare(), "CDF");
  return (
    <section className="mt-4 rounded-2xl border border-line bg-paper p-4">
      <h2 className="font-display text-lg font-semibold">{tr("misoTitle")}</h2>
      <p className="mt-1 text-sm text-muted">{tr("misoLead")}</p>
      <p className="mt-2 text-sm">{tr("misoFree")}</p>
      <p className="mt-3 text-lg font-bold text-price">
        {free ? phrase(lang, "misoOffered", { hour, area }) : phrase(lang, "misoPrice", { money, hour, area })}
      </p>
      {held ? (
        <p className="mt-2 text-sm font-semibold text-primary">{tr("misoAsked")}</p>
      ) : (
        <button type="button" onClick={onAsk} className="mt-3 h-11 w-full rounded-xl bg-price font-semibold text-on-primary">
          {tr("misoAsk")}
        </button>
      )}
    </section>
  );
}

function Gallery({ photos, title }: { photos: string[]; title: string }) {
  const { tr } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  if (photos.length === 0) {
    return <div className="mt-3 flex h-80 items-center justify-center rounded-2xl bg-mist text-sm text-muted">{tr("noPhoto")}</div>;
  }
  return (
    <div className="mt-3">
      <div className="relative">
        <div
          ref={ref}
          onScroll={(e) => {
            const el = e.currentTarget;
            setI(Math.round(el.scrollLeft / Math.max(el.clientWidth, 1)));
          }}
          className="flex snap-x snap-mandatory overflow-x-auto rounded-2xl no-scrollbar"
        >
          {photos.map((src, idx) => (
            <img
              key={`${idx}-${src.slice(0, 24)}`}
              src={src}
              alt={title}
              className="h-80 w-full shrink-0 snap-center bg-mist object-contain"
            />
          ))}
        </div>
        {photos.length > 1 ? (
          <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-primary/85 px-2.5 py-1 text-xs font-semibold text-on-primary">
            {i + 1} / {photos.length}
          </span>
        ) : null}
      </div>
      {photos.length > 1 ? (
        <div className="mt-2 flex gap-2 overflow-x-auto no-scrollbar">
          {photos.map((src, idx) => (
            <button
              key={src}
              type="button"
              aria-label={`Photo ${idx + 1}`}
              onClick={() => {
                const el = ref.current;
                if (!el) return;
                el.scrollTo({ left: idx * el.clientWidth, behavior: "smooth" });
                setI(idx);
              }}
              className={`shrink-0 rounded-lg ring-2 ${i === idx ? "ring-primary" : "ring-transparent"}`}
            >
              <img src={src} alt="" className="h-14 w-14 rounded-lg object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function Round({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex flex-col items-center gap-1 text-xs font-semibold">
      <span className="flex size-12 items-center justify-center rounded-full bg-paper ring-1 ring-line">{icon}</span>
      {label}
    </button>
  );
}

function Sheet({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  const { tr } = useI18n();
  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-primary/40" role="presentation" onClick={onClose}>
      <div
        role="dialog"
        aria-modal
        aria-label={title}
        className="max-h-screen w-full max-w-lg overflow-y-auto rounded-t-3xl bg-paper p-5 pb-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button type="button" onClick={onClose} className="h-10 px-2 text-sm font-semibold text-muted">
            {tr("close")}
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
