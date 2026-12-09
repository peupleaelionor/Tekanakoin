"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Upload } from "lucide-react";
import {
  categoryLabels,
  paymentMethodLabels,
  provinces,
  qualityLabels,
  sellerTypeLabels,
  unitLabels,
} from "@/lib/sample-data";

const roles = ["individual", "pro", "buyer"] as const;

export default function SellPage() {
  const [role, setRole] = useState<(typeof roles)[number]>("individual");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("mode");
  const [quality, setQuality] = useState("good");
  const [quantity, setQuantity] = useState("1");
  const [unit, setUnit] = useState("piece");
  const [price, setPrice] = useState("");
  const [currency, setCurrency] = useState("CDF");
  const [province, setProvince] = useState("Kinshasa");
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [payments, setPayments] = useState<string[]>(["airtel_money", "cash"]);
  const [photos, setPhotos] = useState<string[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [formError, setFormError] = useState("");

  const preview = useMemo(() => photos, [photos]);
  const showQuantity = !["emploi", "immobilier", "services", "vehicules"].includes(category);
  const priceLabel =
    category === "emploi" ? "Salaire" : category === "immobilier" ? "Loyer" : "Prix";

  function togglePayment(id: string) {
    setPayments((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function onPhotos(list: FileList | null) {
    if (!list) return;
    const next = Array.from(list).slice(0, 6);
    setFiles(next);
    setPhotos(next.map((file) => URL.createObjectURL(file)));
  }

  async function publish() {
    setBusy(true);
    setFormError("");
    const images: string[] = [];
    for (const file of files) {
      const body = new FormData();
      body.append("file", file);
      const response = await fetch("/api/upload", { method: "POST", body });
      const data = await response.json().catch(() => null);
      if (response.ok && data?.url) images.push(data.url);
    }
    const response = await fetch("/api/listings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        description,
        category,
        quality,
        quantity: Number(quantity),
        unit,
        price: Number(price),
        currency,
        province,
        city,
        district,
        sellerType: role,
        paymentMethods: payments,
        images,
      }),
    });
    const data = await response.json().catch(() => null);
    setBusy(false);
    if (!response.ok || !data?.ok) {
      setFormError(data?.error || "Publication impossible.");
      return;
    }
    setNote(
      data.source === "database"
        ? "Annonce enregistrée."
        : images.length < files.length
          ? "Annonce visible ici. Ajoutez DATABASE_URL pour la garder, et Cloudinary pour les photos."
          : "Annonce visible ici. Ajoutez DATABASE_URL pour la garder après redémarrage."
    );
    setSent(true);
  }

  if (sent) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-primary-100 bg-primary-50 p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-700">
            Annonce préparée
          </p>
          <h1 className="mt-2 text-2xl font-bold text-gray-900">{title}</h1>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            {sellerTypeLabels[role]} · {categoryLabels[category]} · {city || province}.{" "}
            {showQuantity ? `${quantity} ${unitLabels[unit] || unit}. ` : ""}
            Le paiement{" "}
            {payments
              .map((id) => paymentMethodLabels[id])
              .filter(Boolean)
              .join(", ") || "à convenir"}{" "}
            est noté. {note}
          </p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="mt-6 h-12 rounded-xl bg-primary-700 px-6 text-sm font-semibold text-white"
          >
            Modifier l'annonce
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-canvas">
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <p className="text-sm font-medium text-primary-700">Tekanakoin</p>
        <h1 className="mt-1 text-2xl font-semibold text-gray-900">Déposer une annonce</h1>
        <p className="mt-2 text-sm text-gray-600">
          C'est gratuit. La mise en avant payante arrivera plus tard, en mobile money.{" "}
          <a href="/compte?next=/sell" className="font-semibold text-primary-700">Créez un compte</a> pour signer vos messages.
          Un objet, un service, un local ou un emploi.
        </p>
      </div>

      <div className="space-y-6">
        <section className="rounded-2xl border border-gray-200 bg-white p-5">
          <h2 className="text-base font-semibold text-gray-900">Vous êtes</h2>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {roles.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setRole(item)}
                className={`min-h-12 rounded-xl border px-2 text-sm font-semibold ${
                  role === item
                    ? "border-primary-700 bg-primary-50 text-primary-800"
                    : "border-gray-200 text-gray-600"
                }`}
              >
                {sellerTypeLabels[item]}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-500">
            {role === "buyer"
              ? "Décrivez ce que vous cherchez."
              : "Décrivez ce que vous proposez."}
          </p>
        </section>

        <section className="rounded-2xl border border-gray-200 bg-white p-5">
          <h2 className="text-base font-semibold text-gray-900">Photos</h2>
          <p className="mt-1 text-sm text-gray-500">
            Jusqu'à 6 photos. Un téléphone, une paire de chaussures, un local.
          </p>
          <label className="mt-4 flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 px-4 py-6 text-center">
            <Upload className="h-6 w-6 text-gray-400" />
            <span className="mt-2 text-sm text-gray-600">
              Touchez pour ajouter des photos
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(event) => onPhotos(event.target.files)}
            />
          </label>
          {preview.length > 0 && (
            <div className="mt-3 grid grid-cols-3 gap-2">
              {preview.map((src) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  className="aspect-square rounded-xl object-cover"
                />
              ))}
            </div>
          )}
        </section>

        <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-5">
          <h2 className="text-base font-semibold text-gray-900">L'annonce</h2>
          <Field label="Titre">
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder={
                role === "buyer"
                  ? "ex: Recherche un appartement à Gombe"
                  : "ex: iPhone 13, 128 Go"
              }
              className={inputClass}
            />
          </Field>
          <Field label="Description">
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={4}
              placeholder="État, disponibilité, quartier, ce qui est inclus…"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-base outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-600/20"
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Catégorie">
              <Select value={category} onChange={setCategory}>
                {Object.entries(categoryLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="État">
              <Select value={quality} onChange={setQuality}>
                {Object.entries(qualityLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
        </section>

        <section className="rounded-2xl border border-gray-200 bg-white p-5">
          <h2 className="text-base font-semibold text-gray-900">{priceLabel}</h2>
          {showQuantity ? (
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Field label="Quantité">
              <input
                inputMode="decimal"
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Unité">
              <Select value={unit} onChange={setUnit}>
                {Object.entries(unitLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
          ) : null}
          <div className="mt-4 flex gap-3">
            <Field label={priceLabel}>
              <input
                inputMode="decimal"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                placeholder="0"
                className={inputClass}
              />
            </Field>
            <div className="w-28">
              <Field label="Devise">
                <Select value={currency} onChange={setCurrency}>
                  <option value="CDF">CDF</option>
                  <option value="USD">USD</option>
                </Select>
              </Field>
            </div>
          </div>
        </section>

        <section className="space-y-4 rounded-2xl border border-gray-200 bg-white p-5">
          <h2 className="text-base font-semibold text-gray-900">
            Où se trouve le lot
          </h2>
          <Field label="Province">
            <Select value={province} onChange={setProvince}>
              {provinces.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Select>
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Ville">
              <input
                value={city}
                onChange={(event) => setCity(event.target.value)}
                placeholder="ex: Kikwit"
                className={inputClass}
              />
            </Field>
            <Field label="Commune ou quartier">
              <input
                value={district}
                onChange={(event) => setDistrict(event.target.value)}
                placeholder="ex: Lukemi"
                className={inputClass}
              />
            </Field>
          </div>
        </section>

        <section className="rounded-2xl border border-gray-200 bg-white p-5">
          <h2 className="text-base font-semibold text-gray-900">
            Paiement accepté
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Airtel Money, Orange Money et M-Pesa sont préparés. Aucun débit
            tant que l'opérateur n'est pas connecté.
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {Object.entries(paymentMethodLabels).map(([id, label]) => (
              <label
                key={id}
                className="flex min-h-12 items-center gap-3 rounded-xl border border-gray-200 px-3 text-sm font-medium text-gray-800"
              >
                <input
                  type="checkbox"
                  checked={payments.includes(id)}
                  onChange={() => togglePayment(id)}
                  className="h-5 w-5 accent-[#0A4D8C]"
                />
                {label}
              </label>
            ))}
          </div>
        </section>

        {formError ? <p className="text-sm text-price">{formError}</p> : null}
        <button
          type="button"
          disabled={!title.trim() || !price.trim() || !city.trim() || busy}
          onClick={publish}
          className="h-12 w-full rounded-xl bg-primary-600 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {busy ? "Publication…" : role === "buyer" ? "Publier la demande" : "Publier l'offre"}
        </button>
      </div>
    </div>
    </div>
  );
}

const inputClass =
  "h-12 w-full rounded-xl border border-gray-200 px-4 text-base outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-600/20";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block flex-1">
      <span className="mb-1.5 block text-sm font-medium text-gray-700">
        {label}
      </span>
      {children}
    </label>
  );
}

function Select({
  value,
  onChange,
  children,
}: {
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${inputClass} appearance-none pr-10`}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
    </div>
  );
}
