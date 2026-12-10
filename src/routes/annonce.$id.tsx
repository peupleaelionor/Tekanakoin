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
import { LISTINGS, categoryChecks, categoryLabel } from "@/lib/market/data";
import { PAY_LABEL, ago, formatMoney, formatPhone, isReachablePhone, otherMoney, phoneLine, waDigits } from "@/lib/market/format";
import { osmHref, placeFor, placeLabel, sameNeighborhood } from "@/lib/market/places";
import { draftWarning, messagePrompts, offerNotes } from "@/lib/market/prompts";
import {
  addAlert,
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
import type { Listing } from "@/lib/market/types";

export const Route = createFileRoute("/annonce/$id")({ component: AnnoncePage });

function findListing(id: string, mine: Listing[], hidden: string[]) {
  if (hidden.includes(id)) return undefined;
  return [...mine, ...LISTINGS].find((l) => l.id === id);
}

function AnnoncePage() {
  const { id } = Route.useParams();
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
        <p className="mt-10 text-center font-semibold">
          {masked ? "Vous avez masqué cette annonce." : "Cette annonce n’est plus en ligne."}
        </p>
        <p className="mt-2 text-center text-sm text-muted">
          {masked
            ? "Elle a disparu de votre fil, sur cet appareil seulement."
            : "Elle n’est pas dans le marché, ou elle a été retirée."}
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {masked ? (
            <button
              type="button"
              onClick={() => unhideListing(id)}
              className="h-11 rounded-xl bg-primary px-4 font-semibold text-on-primary"
            >
              Réafficher
            </button>
          ) : null}
          <Link to="/" className="inline-flex h-11 items-center font-semibold text-primary">
            Retour aux annonces
          </Link>
        </div>
      </AppShell>
    );
  }

  return <Detail listing={listing} />;
}

function Detail({ listing }: { listing: Listing }) {
  const saved = useMarket((s) => s.saved.includes(listing.id));
  const followed = useMarket((s) => s.follows.includes(listing.seller.id));
  const hidden = useMarket((s) => s.hidden);
  const [offerOpen, setOfferOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [hideAsk, setHideAsk] = useState(false);
  const [note, setNote] = useState("");
  const [amount, setAmount] = useState(listing.price != null ? String(listing.price) : "");
  const [draft, setDraft] = useState("");
  const [block, setBlock] = useState("");
  const [flash, setFlash] = useState("");
  const [shareOpen, setShareOpen] = useState(false);
  const [qr, setQr] = useState("");
  const line = phoneLine(listing.seller.phone);
  const prompts = messagePrompts(listing);
  const notes = offerNotes(listing);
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
        setFlash("Partage envoyé.");
        return;
      } catch {
        setFlash("Partage annulé.");
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      recordShare(listing.id);
      setFlash("Lien copié.");
    } catch {
      setFlash("Copiez le lien depuis la barre d’adresse.");
    }
  }

  function alertMe() {
    const added = addAlert({
      q: listing.title.split(" ").slice(0, 3).join(" "),
      category: listing.category,
      province: listing.province,
    });
    setFlash(added ? "Alerte enregistrée. Elle est dans Notifications." : "Cette alerte est déjà dans Notifications.");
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
          aria-label="Retour"
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          className="h-11 rounded-full bg-paper px-4 text-sm font-semibold"
          onClick={() => setHideAsk(true)}
        >
          Plus
        </button>
      </div>

      <Gallery photos={listing.photos} title={listing.title} />

      <div className="mt-4 flex flex-wrap gap-2">
        {listing.badges.map((b) => (
          <span key={b} className="rounded-md bg-sun px-2 py-0.5 text-xs font-bold text-ink">
            {b}
          </span>
        ))}
        <span className="rounded-md bg-soft px-2 py-0.5 text-xs font-semibold text-primary">
          {categoryLabel(listing.category)}
        </span>
      </div>

      <h1 className="mt-3 text-2xl font-semibold">{listing.title}</h1>
      <div className="mt-2">
        <PriceBlock listing={listing} size="hero" />
        {other ? (
          <p className="mt-1 text-sm text-muted">
            environ {formatMoney(other.amount, other.currency)} · taux indicatif, pas le cours de la banque
          </p>
        ) : (
          <p className="mt-1 text-sm text-muted">Le vendeur donne le prix après visite.</p>
        )}
        {listing.negotiable && listing.price != null ? (
          <p className="text-sm font-medium text-ink">À discuter légèrement</p>
        ) : null}
      </div>

      <section className="mt-4">
        <div className="mb-2 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Sur la carte</h2>
            <p className="text-sm text-muted">{placeLabel(listing)}</p>
          </div>
          <a className="shrink-0 text-sm font-semibold text-primary" href={osmHref(spot)} target="_blank" rel="noreferrer">
            Agrandir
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
          {spot.precision === "ville"
            ? "La commune n’est pas précisée. Le point est dans la ville. Le rendez-vous se fixe avec le vendeur."
            : "Point dans le quartier, pas l’adresse de la porte. Le rendez-vous se fixe avec le vendeur."}
        </p>
      </section>
      <p className="mt-1 text-xs text-muted" suppressHydrationWarning>
        {ago(listing.postedAt)} · {listing.condition}
      </p>

      <button
        type="button"
        onClick={() => {
          setBlock("");
          setContactOpen(true);
        }}
        className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-on-primary"
      >
        <MessageCircle size={18} /> Contacter
      </button>

      <div className="mt-4 grid grid-cols-4 gap-2 text-center">
        <Round icon={<Bell size={18} />} label="Alerte" onClick={alertMe} />
        <Round icon={<MessageCircle size={18} />} label="Offre" onClick={() => { setBlock(""); setOfferOpen(true); }} />
        <Round icon={<Share2 size={18} />} label="Partager" onClick={() => void openShare()} />
        <Round
          icon={<Bookmark size={18} className={saved ? "fill-primary text-primary" : ""} />}
          label={saved ? "Gardée" : "Garder"}
          onClick={() => {
            toggleSave(listing.id);
            setFlash(saved ? "Retirée des favoris." : "Enregistrée dans Favoris.");
          }}
        />
      </div>
      {flash ? (
        <p role="status" className="mt-3 text-sm font-semibold text-primary">
          {flash}
        </p>
      ) : null}

      <section className="mt-5 rounded-2xl border border-line bg-soft p-4">
        <p className="flex items-center gap-2 font-display font-semibold text-primary">
          <ShieldCheck size={18} /> Avant de payer
        </p>
        <ul className="mt-2 space-y-1 text-sm">
          {categoryChecks(listing.category).map((line) => (
            <li key={line}>{line}</li>
          ))}
          <li>Tekanakoin ne prend pas l’argent. Sur place, ou mobile money une fois le bien vu.</li>
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-semibold">Description</h2>
        <p className="mt-2 whitespace-pre-line text-sm">{listing.description}</p>
      </section>

      {listing.details && listing.details.length > 0 ? (
        <section className="mt-6">
          <h2 className="text-lg font-semibold">Détails</h2>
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
        <h2 className="text-lg font-semibold">Vendeur</h2>
        <div className="mt-3 flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-full bg-soft font-display text-lg font-bold text-primary">
            {listing.seller.name.slice(0, 1)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-semibold">{listing.seller.name}</p>
            <p className="text-sm text-muted">
              {listing.seller.kind === "professionnel" ? "Professionnel" : "Particulier"}
              {" · "}
              {listing.area === listing.province ? listing.province : listing.area}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              toggleFollow(listing.seller.id);
              setFlash(followed ? "Vous ne suivez plus ce vendeur." : "Vendeur suivi. Retrouvez-le dans Compte.");
            }}
            className="h-10 rounded-full border border-line px-4 text-sm font-semibold"
          >
            {followed ? "Suivi" : "Suivre"}
          </button>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-mist px-3 py-3">
          <div className="min-w-0">
            <p className="flex items-center gap-1 text-xs text-muted">
              <Phone size={14} /> Téléphone
            </p>
            <p className="font-display text-lg font-semibold tracking-wide">{formatPhone(listing.seller.phone)}</p>
            {line ? (
              <p className="text-xs font-semibold text-primary">
                {line.wallet ? `${line.label} · ${line.wallet}` : line.label}
              </p>
            ) : null}
            <p className="text-xs text-muted">
              {reachable ? "Appel et WhatsApp." : "Écrivez dans Tekanakoin. Ce numéro n’ouvre pas WhatsApp."}
            </p>
          </div>
          <button
            type="button"
            className="h-11 shrink-0 rounded-full border border-line bg-paper px-4 text-sm font-semibold"
            onClick={() => {
              const shown = formatPhone(listing.seller.phone);
              void navigator.clipboard.writeText(shown).then(
                () => setFlash("Numéro copié."),
                () => setFlash(shown),
              );
            }}
          >
            Copier
          </button>
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-semibold">Règlement</h2>
        <p className="mt-1 text-sm text-muted">Entre vous et le vendeur. Rien ne transite par Tekanakoin.</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {listing.pay.map((p) => (
            <span key={p} className="rounded-full border border-line bg-paper px-3 py-1 text-sm font-medium">
              {PAY_LABEL[p]}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-semibold">Recherches proches</h2>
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
          <h2 className="text-lg font-semibold">Dans le quartier</h2>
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
          <h2 className="text-lg font-semibold">Dans la même catégorie</h2>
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
        <Sheet onClose={() => setShareOpen(false)} title="Partager l’annonce">
          {qr ? <img src={qr} alt="QR code de l’annonce" className="mx-auto size-52 rounded-xl border border-line bg-paper" /> : null}
          <p className="mt-3 text-center text-sm text-muted">
            Montrez le code au marché, ou envoyez le lien. Il ouvre cette annonce.
          </p>
          <div className="mt-4 grid gap-2">
            <button type="button" className="h-12 rounded-xl bg-primary font-semibold text-on-primary" onClick={() => void share()}>
              Envoyer le lien
            </button>
            <button
              type="button"
              className="h-12 rounded-xl border border-line font-semibold"
              onClick={() => {
                void navigator.clipboard.writeText(window.location.href).then(
                  () => setFlash("Lien copié."),
                  () => setFlash(window.location.href),
                );
                recordShare(listing.id);
              }}
            >
              Copier le lien
            </button>
          </div>
        </Sheet>
      ) : null}

      {contactOpen ? (
        <Sheet onClose={() => setContactOpen(false)} title="Contacter">
          <p className="font-display text-lg font-semibold">{formatPhone(listing.seller.phone)}</p>
          <p className="text-sm text-muted">Écrire à {listing.seller.name}. Rien ne part avant l’envoi.</p>
          <div className="mt-3">
            <PromptChips prompts={prompts} current={draft} onPick={setDraft} />
          </div>
          <label className="mt-3 block text-sm font-semibold">
            Votre texte
            <textarea
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                setBlock("");
              }}
              rows={3}
              className="mt-1 w-full rounded-xl border border-line p-3 text-base"
              placeholder="Ou écrivez le vôtre."
            />
          </label>
          <div className="mt-4 grid gap-2">
            {reachable ? (
              <a
                className="flex h-12 items-center justify-center rounded-xl bg-primary font-semibold text-on-primary"
                href={`https://wa.me/${waDigits(listing.seller.phone)}?text=${encodeURIComponent(draft.trim() || `Bonjour, je vous écris depuis Tekanakoin pour : ${listing.title}`)}`}
                target="_blank"
                rel="noreferrer"
              >
                Ouvrir WhatsApp
              </a>
            ) : null}
            <button
              type="button"
              className={`h-12 rounded-xl font-semibold ${reachable ? "border border-line bg-paper text-ink" : "bg-primary text-on-primary"}`}
              onClick={() => {
                const warn = draftWarning(draft);
                if (warn) {
                  setBlock(warn);
                  return;
                }
                const tid = openThread(listing.id);
                setContactOpen(false);
                void navigate({ to: "/messages", search: { t: tid, d: draft.trim() } });
              }}
            >
              Continuer dans Messages
            </button>
          </div>
          {block ? <p className="mt-3 text-sm font-semibold text-price">{block}</p> : null}
          <p className="mt-3 text-xs text-muted">
            Lieu public. Payez quand vous voyez l’article. Jamais de code PIN.
          </p>
        </Sheet>
      ) : null}

      {hideAsk ? (
        <Sheet onClose={() => setHideAsk(false)} title="Signaler et masquer">
          <p className="text-sm">
            L’annonce disparaît de votre fil, sur cet appareil. Ce n’est pas un signalement envoyé à un
            modérateur : il n’y a pas de file d’attente inventée.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => setHideAsk(false)} className="h-12 rounded-xl bg-mist font-semibold">
              Annuler
            </button>
            <button
              type="button"
              onClick={() => {
                hideListing(listing.id);
                setHideAsk(false);
              }}
              className="h-12 rounded-xl bg-price font-semibold text-on-primary"
            >
              Masquer
            </button>
          </div>
        </Sheet>
      ) : null}

      {offerOpen ? (
        <Sheet onClose={() => setOfferOpen(false)} title="Envoyer une offre">
          <form
            className="grid gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              const value = Number(amount);
              if (!Number.isFinite(value) || value <= 0) {
                setBlock("Indiquez un montant supérieur à zéro.");
                return;
              }
              const warn = draftWarning(note);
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
              Montant ({listing.currency === "USD" ? "$" : "FC"})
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
                  Prix affiché
                </button>
                <button
                  type="button"
                  className="h-10 rounded-full bg-mist px-3 text-sm font-semibold"
                  onClick={() => setAmount(String(Math.max(1, Math.round((listing.price ?? 0) * 0.9))))}
                >
                  Moins 10 %
                </button>
              </div>
            ) : null}
            <label className="text-sm font-semibold">
              Message
              <textarea
                value={note}
                onChange={(e) => {
                  setNote(e.target.value);
                  setBlock("");
                }}
                rows={3}
                className="mt-1 w-full rounded-xl border border-line p-3 text-base"
                placeholder="Je peux passer aujourd’hui."
              />
            </label>
            <PromptChips prompts={notes} current={note} onPick={setNote} />
            {block ? <p className="text-sm font-semibold text-price">{block}</p> : null}
            <button type="submit" className="h-12 rounded-xl bg-primary font-semibold text-on-primary">
              Envoyer l’offre
            </button>
          </form>
        </Sheet>
      ) : null}
    </AppShell>
  );
}

function Gallery({ photos, title }: { photos: string[]; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  if (photos.length === 0) {
    return <div className="mt-3 flex h-80 items-center justify-center rounded-2xl bg-mist text-sm text-muted">Pas de photo</div>;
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
            Fermer
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
