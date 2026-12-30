import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Camera, X } from "lucide-react";
import { useRef, useState, type ChangeEvent } from "react";
import { AppShell } from "@/components/market/shell";
import { BROWSE, CategoryPlate } from "@/components/market/cards";
import { CATEGORIES, KINSHASA_AREAS, PROVINCES, categoryChecks } from "@/lib/market/data";
import { isReachablePhone, formatMoney } from "@/lib/market/format";
import { isMarketReady, publishListing, setProfile, useMarket } from "@/lib/market/store";
import { flags } from "@/lib/market/flags";
import { useI18n, type Key } from "@/lib/market/i18n";
import { tap } from "@/lib/market/theme";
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
  const { tr } = useI18n();
  const ready = useMarket(() => isMarketReady());
  const mine = useMarket((s) => s.mine);
  const profile = useMarket((s) => s.profile);
  const existing = id ? (mine.find((l) => l.id === id) ?? null) : null;

  if (!ready) {
    return (
      <AppShell>
        <h1 className="mt-4 text-2xl font-semibold">{id ? tr("editAd") : tr("newAd")}</h1>
      </AppShell>
    );
  }

  if (id && !existing) {
    return (
      <AppShell>
        <h1 className="mt-4 text-2xl font-semibold">{tr("gone")}</h1>
        <p className="mt-2 text-sm text-muted">{tr("goneHint")}</p>
        <Link to="/publier" search={fresh} className="mt-4 inline-flex h-11 items-center font-semibold text-primary">
          {tr("newAd")}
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
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState(existing?.title ?? "");
  const [priceText, setPriceText] = useState(existing?.price != null ? String(existing.price) : "");
  const [area, setArea] = useState(existing?.area ?? KINSHASA_AREAS[0] ?? "");
  const [currency, setCurrency] = useState<Currency>(existing?.currency ?? "USD");
  const [priceMode, setPriceMode] = useState<"ferme" | "souple" | "place">(
    existing == null ? "ferme" : existing.price == null ? "place" : existing.negotiable ? "souple" : "ferme",
  );
  const [province, setProvince] = useState(existing?.province ?? "Kinshasa");
  const [category, setCategory] = useState(existing?.category ?? CATEGORIES[0]?.id ?? "autres");
  const [error, setError] = useState("");
  const [pay, setPay] = useState<PayMethod[]>(existing?.pay?.length ? existing.pay : ["place"]);
  const fileRef = useRef<HTMLInputElement>(null);
  const { tr } = useI18n();

  function addPhotos(list: FileList | null) {
    const room = 4 - photos.length;
    const files = [...(list ?? [])].slice(0, room);
    if (files.length === 0) return;
    setBusy(true);
    setError("");
    void Promise.all(files.map(compress))
      .then((urls) => setPhotos((current) => [...current, ...urls.filter(Boolean)].slice(0, 4)))
      .catch(() => setError(tr("errPhoto")))
      .finally(() => setBusy(false));
  }

  function goNext() {
    setError("");
    if (step === 1) {
      if (photos.length === 0) return setError(tr("errPhotos"));
      if (title.trim().length < 4) return setError(tr("errTitle"));
    }
    if (step === 2) {
      const price = Number(priceText);
      if (priceMode !== "place" && !(price > 0)) return setError(tr("errPrice"));
      if (!area.trim()) return setError(tr("errPlace"));
    }
    setStep((current) => Math.min(3, current + 1));
  }

  const amount = Number(priceText);
  const shownPrice =
    priceMode === "place" || !(amount > 0) ? tr("priceTalk") : formatMoney(amount, currency);

  return (
    <AppShell>
      <h1 className="mt-4 text-2xl font-semibold">{existing ? tr("editAd") : tr("newAd")}</h1>
      <p className="mt-1 text-sm text-muted">{tr("postLead")}</p>
      <ol className="mt-4 grid grid-cols-3 gap-2">
        {(
          [
            [1, "stepPhoto"],
            [2, "stepMoney"],
            [3, "stepYou"],
          ] as const
        ).map(([n, key]) => (
          <li key={n}>
            <button
              type="button"
              onClick={() => {
                if (n < step) setStep(n);
              }}
              className="w-full text-left"
            >
              <span className={`block h-1.5 rounded-full ${step >= n ? "bg-price" : "bg-line"}`} />
              <span className={`mt-1 block text-xs font-semibold ${step === n ? "text-primary" : "text-muted"}`}>
                {n}. {tr(key)}
              </span>
            </button>
          </li>
        ))}
      </ol>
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
          if (title.length < 4) return setError(tr("errTitle"));
          if (priceMode !== "place" && (!price || price <= 0)) return setError(tr("errPrice"));
          if (photos.length === 0) return setError(tr("errPhotos"));
          const normalized = phone.startsWith("+") ? phone : `+${phone}`;
          if (!isReachablePhone(normalized)) {
            return setError(tr("errPhone"));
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
          if (flags.haptics) tap("success");
          void navigate({ to: "/annonce/$id", params: { id: listing.id } });
        }}
      >
        <div className={step === 1 ? "contents" : "hidden"}>
        <div className="w-full min-w-0">
          <p className="text-sm font-semibold">{tr("photos")}</p>
          <p className="mt-1 text-sm text-muted">{tr("photosHint")}</p>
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
                      aria-label={tr("removePhoto")}
                      onClick={() => setPhotos(photos.filter((_, i) => i !== slot))}
                      className="absolute top-1 right-1 flex size-7 items-center justify-center rounded-full bg-primary text-on-primary"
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
                  <span className="text-xs font-semibold">{slot === 0 ? tr("addPhoto") : slot + 1}</span>
                </button>
              );
            })}
          </div>
          {busy ? <p className="mt-2 text-sm font-semibold text-primary">{tr("preparingPhotos")}</p> : null}
        </div>

        <Field label={tr("title")} name="title" placeholder={tr("titlePh")} value={title} onChange={setTitle} />
        <div>
          <p className="text-sm font-semibold">{tr("category")}</p>
          <div className="mt-2 flex w-full min-w-0 gap-2 overflow-x-auto no-scrollbar pb-1">
            {BROWSE.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className="w-[4.6rem] shrink-0"
              >
                <CategoryPlate id={cat.id} label={tr(`cat_${cat.id}` as Key)} active={category === cat.id} />
              </button>
            ))}
          </div>
        </div>
        <ul className="space-y-1 rounded-2xl bg-soft p-3 text-sm">
          {categoryChecks(category).map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        </div>
        <div className={step === 2 ? "contents" : "hidden"}>
        <div className="grid grid-cols-2 gap-3">
          <Field
            label={tr("price")}
            name="price"
            inputMode="numeric"
            placeholder="15"
            disabled={priceMode === "place"}
            value={priceText}
            onChange={setPriceText}
          />
          <label className="text-sm font-semibold">
            {tr("currency")}
            <select
              name="currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              className="mt-1 h-12 w-full rounded-xl border border-line bg-paper px-3"
            >
              <option value="USD">{tr("dollar")}</option>
              <option value="CDF">{tr("franc")}</option>
            </select>
          </label>
        </div>
        <p className="text-xs text-muted">{tr("oneMoney")}</p>
        <div>
          <p className="text-sm font-semibold">{tr("thePrice")}</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {(
              [
                ["ferme", "firm"],
                ["souple", "flexible"],
                ["place", "onSite"],
              ] as const
            ).map(([id, key]) => (
              <button
                key={id}
                type="button"
                onClick={() => setPriceMode(id)}
                className={`h-11 rounded-full text-sm font-semibold ${priceMode === id ? "bg-primary text-on-primary" : "bg-paper text-ink ring-1 ring-line"}`}
              >
                {tr(key)}
              </button>
            ))}
          </div>
        </div>
        <label className="text-sm font-semibold">
          {tr("condition")}
          <select
            name="condition"
            defaultValue={existing?.condition ?? "Bon état"}
            className="mt-1 h-12 w-full rounded-xl border border-line bg-paper px-3"
          >
            {(
              [
                ["Neuf", "stateNew"],
                ["Comme neuf", "stateLike"],
                ["Bon état", "stateGood"],
                ["À réviser", "stateFix"],
              ] as const
            ).map(([value, key]) => (
              <option key={value} value={value}>
                {tr(key)}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold">
          {tr("province")}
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
          {tr("area")}
          {province === "Kinshasa" ? (
            <select
              name="area"
              value={KINSHASA_AREAS.includes(area) ? area : KINSHASA_AREAS[0]}
              onChange={(e) => setArea(e.target.value)}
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
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="Goma, Lubumbashi, Matadi…"
              className="mt-1 h-12 w-full rounded-xl border border-line px-3"
            />
          )}
        </label>
        <label className="text-sm font-semibold">
          {tr("description")}
          <textarea
            name="description"
            rows={4}
            defaultValue={existing?.description ?? ""}
            className="mt-1 w-full rounded-xl border border-line p-3"
            placeholder={tr("descPh")}
          />
        </label>
        </div>
        <div className={step === 3 ? "contents" : "hidden"}>
        <div className="grid grid-cols-2 gap-3">
          <Field
            label={tr("yourName")}
            name="name"
            placeholder={tr("firstName")}
            defaultValue={existing?.seller.name ?? profile.name}
          />
          <label className="text-sm font-semibold">
            {tr("youAre")}
            <select
              name="kind"
              defaultValue={existing?.seller.kind ?? "particulier"}
              className="mt-1 h-12 w-full rounded-xl border border-line bg-paper px-3"
            >
              <option value="particulier">{tr("individual")}</option>
              <option value="professionnel">{tr("pro")}</option>
            </select>
          </label>
        </div>
        <Field
          label={tr("whatsapp")}
          name="phone"
          placeholder="+243 81 000 00 00"
          defaultValue={existing?.seller.phone ?? profile.phone}
        />
        <div>
          <p className="text-sm font-semibold">{tr("payTitle")}</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(
              [
                ["place", "payPlace"],
                ["airtel", "payAirtel"],
                ["orange", "payOrange"],
                ["mpesa", "payMpesa"],
              ] as const
            ).map(([value, key]) => {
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
                  {tr(key)}
                </button>
              );
            })}
          </div>
        </div>
        </div>
        <aside className="flex gap-3 rounded-2xl border border-line bg-paper p-3">
          {photos[0] ? (
            <img src={photos[0]} alt="" className="size-16 shrink-0 rounded-xl object-cover" />
          ) : (
            <span className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-mist text-primary">
              <Camera size={20} />
            </span>
          )}
          <div className="min-w-0">
            <p className="text-xs font-semibold text-muted">{tr("preview")}</p>
            <p className="truncate text-lg font-bold text-price">{shownPrice}</p>
            <p className="truncate text-sm font-semibold">{title.trim() || tr("titlePh")}</p>
            <p className="truncate text-xs text-muted">{area ? `${area} · ${province}` : province}</p>
          </div>
        </aside>
        {error ? <p className="text-sm font-semibold text-price">{error}</p> : null}
        <div className="grid grid-cols-2 gap-2">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => {
                setError("");
                setStep((current) => current - 1);
              }}
              className="h-12 rounded-xl bg-paper font-semibold text-primary ring-1 ring-line"
            >
              {tr("back")}
            </button>
          ) : (
            <span />
          )}
          {step < 3 ? (
            <button type="button" onClick={goNext} className="h-12 rounded-xl bg-primary font-semibold text-on-primary">
              {tr("obNext")}
            </button>
          ) : (
            <button
              type="submit"
              disabled={busy}
              className="h-12 rounded-xl bg-price font-semibold text-on-primary disabled:opacity-60"
            >
              {busy ? tr("preparing") : existing ? tr("save") : tr("publish")}
            </button>
          )}
        </div>
        <p className="text-xs text-muted">{tr("deviceNote")}</p>
      </form>
    </AppShell>
  );
}

function Field({
  label,
  name,
  placeholder,
  inputMode,
  disabled,
  defaultValue,
  value,
  onChange,
}: {
  label: string;
  name: string;
  placeholder?: string;
  inputMode?: "numeric";
  disabled?: boolean;
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <label className="text-sm font-semibold">
      {label}
      <input
        name={name}
        placeholder={placeholder}
        inputMode={inputMode}
        disabled={disabled}
        {...(onChange
          ? { value: value ?? "", onChange: (e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value) }
          : { defaultValue })}
        className="mt-1 h-12 w-full rounded-xl border border-line bg-paper px-3 disabled:bg-mist"
      />
    </label>
  );
}
