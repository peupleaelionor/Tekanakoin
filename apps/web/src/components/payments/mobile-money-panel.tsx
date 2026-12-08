"use client";

import { useState } from "react";
import { Shield, Smartphone } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import {
  MOBILE_MONEY_PROVIDERS,
  type MobileMoneyIntent,
} from "@/lib/mobile-money";

export function MobileMoneyPanel({
  amount,
  currency,
  listingId,
  quantity,
  unitLabel,
}: {
  amount: number;
  currency: string;
  listingId: string;
  quantity: number;
  unitLabel: string;
}) {
  const [provider, setProvider] = useState<string>("airtel_money");
  const [phone, setPhone] = useState("+243");
  const [error, setError] = useState("");
  const [intent, setIntent] = useState<MobileMoneyIntent | null>(null);

  const total = amount * quantity;

  async function submit() {
    setError("");
    const response = await fetch("/api/payments/mobile-money", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        provider,
        phone,
        amount: total,
        currency,
        listingId,
      }),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || !result?.ok) {
      setIntent(null);
      setError(result?.error || "Paiement impossible pour le moment.");
      return;
    }
    setIntent(result.intent);
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-primary-700">
            Mobile money
          </p>
          <p className="mt-1 text-2xl font-bold text-price">
            {formatPrice(amount, currency)}
            <span className="text-sm font-medium text-gray-500">
              {" "}
              / {unitLabel}
            </span>
          </p>
          <p className="mt-1 text-sm text-gray-500">
            {quantity} {unitLabel} · {formatPrice(total, currency)}
          </p>
        </div>
        <Smartphone className="h-5 w-5 text-primary-600" />
      </div>

      {intent ? (
        <div className="mt-5 rounded-xl bg-primary-50 p-4">
          <p className="text-sm font-semibold text-primary-900">
            Demande {intent.id} enregistrée
          </p>
          <p className="mt-1 text-sm text-primary-800">
            {MOBILE_MONEY_PROVIDERS.find((item) => item.id === intent.provider)
              ?.label}{" "}
            · {intent.phone}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-primary-800">
            {intent.note} Vous pourrez confirmer le push USSD dès que
            l'opérateur sera branché.
          </p>
          <button
            type="button"
            onClick={() => setIntent(null)}
            className="mt-3 text-xs font-medium text-primary-700 underline"
          >
            Modifier le numéro
          </button>
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {MOBILE_MONEY_PROVIDERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setProvider(item.id)}
                className={`rounded-xl border px-2 py-3 text-center text-xs font-semibold leading-tight ${
                  provider === item.id
                    ? "border-primary-600 bg-primary-50 text-primary-800"
                    : "border-gray-200 text-gray-600"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <label className="block text-sm font-medium text-gray-700" htmlFor="mm-phone">
            Numéro mobile money
          </label>
          <input
            id="mm-phone"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="+243 81 000 0000"
            className="h-12 w-full rounded-xl border border-gray-200 px-4 text-base outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
          />
          <p className="text-xs text-gray-400">
            {MOBILE_MONEY_PROVIDERS.find((item) => item.id === provider)?.hint}
          </p>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <button
            type="button"
            onClick={submit}
            className="flex h-12 w-full items-center justify-center rounded-xl bg-accent-500 text-sm font-semibold text-gray-900 shadow-lg shadow-accent-500/25 hover:bg-accent-400"
          >
            Préparer le paiement
          </button>
        </div>
      )}

      <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-400">
        <Shield className="h-3.5 w-3.5" />
        Parcours Tekanakoin · pas encore débité
      </div>
    </div>
  );
}
