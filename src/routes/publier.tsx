import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Camera, X } from "lucide-react";
import { useRef, useState } from "react";
import { AppShell } from "@/components/market/shell";
import { BROWSE } from "@/components/market/cards";
import { CATEGORIES, KINSHASA_AREAS, PROVINCES, categoryChecks } from "@/lib/market/data";
import { isReachablePhone } from "@/lib/market/format";
import { isMarketReady, publishListing, setProfile, useMarket } from "@/lib/market/store";
import type { Condition, Currency, Listing, PayMethod, Profile, SellerKind } from "@/lib/market/types";

function str(v: unknown) {
  return typeof v === "string" ? v : "";
}

export const Route = createFileRoute("/publier")({
  validateSearch: (search: Record<string, unknown>) => ({ id: str(search.id) }),
  component: PublierPage,
});

async function compress(file: File): Promise<string> {
  const data = await file.arrayBuffer();
  const blob = new Blob([data]);
  const url = URL.createObjectURL(blob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("photo"));
      el.src = url;
    });
    const scale = Math.min(1, 1100 / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.72);
  } finally {
    URL.revokeObjectURL(url);
  }
}

const fresh = { id: "" };

function PublierPage() {
  const { id } = Route.useSearch();
  const ready = useMarket(() => isMarketReady());
  const mine = useMarket((s) => s.mine);
  const profile = useMarket((s) => s.profile);
  const existing = id ? (mine.find((l) => l.id === id) ?? null) : null;

  if (!ready) {
    return (
      <AppShell>
        <h1 className="mt-4 text-2xl font-semibold">{id ? "Modifier l’annonce" : "Déposer une annonce"}</h1>
      </AppShell>
    );
  }

  if (id && !existing) {
    return (
      <AppShell>
        <h1 className="mt-4 text-2xl font-semibold">Annonce introuvable</h1>
        <p className="mt-2 text-sm text-muted">Elle n’est pas sur cet appareil. Seules vos annonces se modifient.</p>
        <Link to="/publier" search={fresh} className="mt-4 inline-flex h-11 items-center font-semibold text-primary">
          Déposer une nouvelle annonce
        </Link>
      </AppShell>
    );
  }

  return <PublishForm key={existing?.id ?? "new"} existing={existing} profile={profile} />;
}

function PublishForm({ existing, profile }: { existing: Listing | null; profile: Profile }) {
  const navigate = useNavigate();
  const [photos, setPhotos] = useState<string[]>(existing?.photos ?? []);
  const [busy, setBusy] = useState(false);
  const [priceMode, setPriceMode] = useState<"ferme" | "souple" | "place">(
    existing == null ? "ferme" : existing.price == null ? "place" : existing.negotiable ? "souple" : "ferme",
  );
  const [province, setProvince] = useState(existing?.province ?? "Kinshasa");
  const [category, setCategory] = useState(existing?.category ?? CATEGORIES[0]?.id ?? "autres");
  const [error, setError] = useState("");
  const [pay, setPay] = useState<PayMethod[]>(existing?.pay?.length ? existing.pay : ["place"]);
  const fileRef = useRef<HTMLInputElement>(null);

  function addPhotos(list: FileList | null) {
    const room = 4 - photos.length;
    const files = [...(list ?? [])].slice(0, room);
    if (files.length === 0) return;
    setBusy(true);
    setError("");
    void Promise.all(files.map(compress))
      .then((urls) => setPhotos((current) => [...current, ...urls.filter(Boolean)].slice(0, 4)))
      .catch(() => setError("Cette photo n’a pas pu être lue."))
      .finally(() => setBusy(false));
  }

  return (
    <AppShell>
      <h1 className="mt-4 text-2xl font-semibold">{existing ? "Modifier l’annonce" : "Déposer une annonce"}</h1>
      <p className="mt-1 text-sm text-muted">
        Photo, prix dans une seule monnaie, commune. Le numéro WhatsApp, le vrai, s’ouvre en un tap depuis l’annonce.
      </p>
      <form
        className="mt-5 flex w-full min-w-0 max-w-full flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          setError("");
          const data = new FormData(e.currentTarget);
          const title = String(data.get("title") ?? "").trim();
          const phone = String(data.get("phone") ?? "").replace(/\s/g, "");
          const priceRaw = String(data.get("price") ?? "");
          const price = priceMode === "place" ? null : Number(priceRaw);
          if (title.length < 4) return setError("Le titre est trop court.");
          if (priceMode !== "place" && (!price || price <= 0)) return setError("Indiquez un prix, ou choisissez « prix sur place ».");
          if (photos.length === 0) return setError("Ajoutez au moins une photo.");
          const normalized = phone.startsWith("+") ? phone : `+${phone}`;
          if (!isReachablePhone(normalized)) {
            return setError("Numéro WhatsApp invalide. Écrivez +243 puis 9 chiffres, par exemple +243 81 000 00 00.");
          }
          const name = String(data.get("name") ?? "").trim() || "Moi";
          const currency = (data.get("currency") as Currency) || "USD";
          const kind = (data.get("kind") as SellerKind) || "particulier";
          const payChosen = pay.length ? pay : (["place"] as PayMethod[]);
          const listing: Listing = {
            id: existing?.id ?? `u-${Date.now().toString(36)}`,
            title,
            price,
            currency,
            category: category,
            condition: String(data.get("condition")) as Condition,
            province,
            city: province === "Kinshasa" ? "Kinshasa" : String(data.get("area")),
            area: String(data.get("area")),
            description: String(data.get("description") ?? "").trim(),
            photos,
            seller: { id: "me", name, kind, phone: normalized },
            pay: payChosen,
            postedAt: existing?.postedAt ?? Date.now(),
            badges: existing?.badges ?? ["Nouveau", ...(kind === "professionnel" ? (["Pro"] as const) : [])],
            similar: existing?.similar ?? title.toLowerCase().split(/\s+/).slice(0, 3),
            negotiable: priceMode !== "ferme",
            details: existing?.details,
            priceNote: existing?.priceNote,
          };
          setProfile({ name, phone: normalized });
          publishListing(listing);
          void navigate({ to: "/annonce/$id", params: { id: listing.id } });
        }}
      >
        <div className="w-full min-w-0">
          <p className="text-sm font-semibold">Photos</p>
          <p className="mt-1 text-sm text-muted">Jusqu’à 4. La première est la photo principale.</p>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            onChange={(e) => {
              addPhotos(e.target.files);
              e.target.value = "";
            }}
          />
          <div className="mt-3 grid w-full grid-cols-4 gap-2">
            {[0, 1, 2, 3].map((slot) => {
              const src = photos[slot];
              if (src) {
                return (
                  <div key={slot} className="relative aspect-square">
                    <img src={src} alt="" className="h-full w-full rounded-2xl object-cover" />
                    <button
                      type="button"
                      aria-label="Retirer la photo"
                      onClick={() => setPhotos(photos.filter((_, i) => i !== slot))}
                      className="absolute top-1 right-1 flex size-7 items-center justify-center rounded-full bg-ink text-on-primary"
                    >
                      <X size={14} />
                    </button>
                  </div>
                );
              }
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="flex aspect-square flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-line bg-paper text-primary"
                >
                  <Camera size={20} />
                  <span className="text-xs font-semibold">{slot === 0 ? "Ajouter" : slot + 1}</span>
                </button>
              );
            })}
          </div>
          {busy ? <p className="mt-2 text-sm font-semibold text-primary">Préparation des photos…</p> : null}
        </div>

        <Field label="Titre" name="title" placeholder="Toyota Ractis, clim, Ngaliema" required defaultValue={existing?.title} />
        <div>
          <p className="text-sm font-semibold">Catégorie</p>
          <div className="mt-2 flex w-full min-w-0 gap-2 overflow-x-auto no-scrollbar pb-1">
            {BROWSE.map((cat) => {
              const on = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className="flex w-16 shrink-0 flex-col items-center gap-1"
                >
                  <img
                    src={cat.cover}
                    alt=""
                    className={`aspect-square w-full rounded-2xl object-cover ${on ? "ring-2 ring-primary" : "ring-1 ring-line"}`}
                  />
                  <span className={`text-xs font-semibold ${on ? "text-primary" : ""}`}>{cat.short}</span>
                </button>
              );
            })}
          </div>
        </div>
        <ul className="space-y-1 rounded-2xl bg-soft p-3 text-sm">
          {categoryChecks(category).map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <div className="grid grid-cols-2 gap-3">
          <Field
            label="Prix"
            name="price"
            inputMode="numeric"
            placeholder="15"
            disabled={priceMode === "place"}
            defaultValue={existing?.price != null ? String(existing.price) : ""}
          />
          <label className="text-sm font-semibold">
            Monnaie
            <select
              name="currency"
              defaultValue={existing?.currency ?? "USD"}
              className="mt-1 h-12 w-full rounded-xl border border-line bg-paper px-3"
            >
              <option value="USD">Dollar ($)</option>
              <option value="CDF">Franc (FC)</option>
            </select>
          </label>
        </div>
        <p className="text-xs text-muted">Une seule monnaie. L’autre s’affiche toute seule, au taux indicatif.</p>
        <div>
          <p className="text-sm font-semibold">Le prix</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {(
              [
                ["ferme", "Ferme"],
                ["souple", "Discutable"],
                ["place", "Sur place"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setPriceMode(id)}
                className={`h-11 rounded-full text-sm font-semibold ${priceMode === id ? "bg-primary text-on-primary" : "bg-paper text-ink ring-1 ring-line"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <label className="text-sm font-semibold">
          État
          <select
            name="condition"
            defaultValue={existing?.condition ?? "Bon état"}
            className="mt-1 h-12 w-full rounded-xl border border-line bg-paper px-3"
          >
            {["Neuf", "Comme neuf", "Bon état", "À réviser"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold">
          Province
          <select
            className="mt-1 h-12 w-full rounded-xl border border-line bg-paper px-3"
            value={province}
            onChange={(e) => setProvince(e.target.value)}
          >
            {PROVINCES.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold">
          Commune ou ville
          {province === "Kinshasa" ? (
            <select
              name="area"
              defaultValue={existing?.province === "Kinshasa" ? existing.area : KINSHASA_AREAS[0]}
              className="mt-1 h-12 w-full rounded-xl border border-line bg-paper px-3"
            >
              {(existing && existing.province === "Kinshasa" && !KINSHASA_AREAS.includes(existing.area)
                ? [existing.area, ...KINSHASA_AREAS]
                : KINSHASA_AREAS
              ).map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          ) : (
            <input
              name="area"
              required
              defaultValue={existing && existing.province !== "Kinshasa" ? existing.area : ""}
              placeholder="Goma, Lubumbashi, Matadi…"
              className="mt-1 h-12 w-full rounded-xl border border-line px-3"
            />
          )}
        </label>
        <label className="text-sm font-semibold">
          Description
          <textarea
            name="description"
            rows={4}
            defaultValue={existing?.description ?? ""}
            className="mt-1 w-full rounded-xl border border-line p-3"
            placeholder="Ce qui est inclus, ce qui ne l’est pas, où se voir."
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <Field
            label="Votre nom"
            name="name"
            placeholder="Prénom"
            required
            defaultValue={existing?.seller.name ?? profile.name}
          />
          <label className="text-sm font-semibold">
            Vous êtes
            <select
              name="kind"
              defaultValue={existing?.seller.kind ?? "particulier"}
              className="mt-1 h-12 w-full rounded-xl border border-line bg-paper px-3"
            >
              <option value="particulier">Particulier</option>
              <option value="professionnel">Professionnel</option>
            </select>
          </label>
        </div>
        <Field
          label="WhatsApp"
          name="phone"
          placeholder="+243 81 000 00 00"
          required
          defaultValue={existing?.seller.phone ?? profile.phone}
        />
        <div>
          <p className="text-sm font-semibold">Règlement accepté</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(
              [
                ["place", "Sur place"],
                ["airtel", "Airtel Money"],
                ["orange", "Orange Money"],
                ["mpesa", "M-Pesa"],
              ] as const
            ).map(([value, label]) => {
              const on = pay.includes(value);
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() =>
                    setPay((current) =>
                      current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
                    )
                  }
                  className={`h-11 rounded-full text-sm font-semibold ${on ? "bg-primary text-on-primary" : "bg-paper text-ink ring-1 ring-line"}`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
        {error ? <p className="text-sm font-semibold text-price">{error}</p> : null}
        <button
          type="submit"
          disabled={busy}
          className="h-12 rounded-xl bg-price font-semibold text-on-primary disabled:opacity-60"
        >
          {busy ? "Photos…" : existing ? "Enregistrer" : "Publier"}
        </button>
        <p className="text-xs text-muted">
          L’annonce reste sur cet appareil. Ne demandez jamais un acompte avant que l’acheteur ait vu le bien.
        </p>
      </form>
    </AppShell>
  );
}

function Field({
  label,
  name,
  placeholder,
  required,
  inputMode,
  disabled,
  defaultValue,
}: {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  inputMode?: "numeric";
  disabled?: boolean;
  defaultValue?: string;
}) {
  return (
    <label className="text-sm font-semibold">
      {label}
      <input
        name={name}
        placeholder={placeholder}
        required={required}
        inputMode={inputMode}
        disabled={disabled}
        defaultValue={defaultValue}
        className="mt-1 h-12 w-full rounded-xl border border-line bg-paper px-3 disabled:bg-mist"
      />
    </label>
  );
}
