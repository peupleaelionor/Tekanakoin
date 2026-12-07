export const MOBILE_MONEY_PROVIDERS = [
  {
    id: "airtel_money",
    label: "Airtel Money",
    hint: "Souvent 97 ou 99",
  },
  {
    id: "orange_money",
    label: "Orange Money",
    hint: "Souvent 84, 85 ou 89",
  },
  {
    id: "mpesa",
    label: "M-Pesa",
    hint: "Vodacom, souvent 81, 82 ou 83",
  },
] as const;

export type MobileMoneyProvider = (typeof MOBILE_MONEY_PROVIDERS)[number]["id"];

export interface MobileMoneyIntent {
  id: string;
  provider: MobileMoneyProvider;
  phone: string;
  amount: number;
  currency: string;
  listingId?: string;
  status: "pending_provider";
  createdAt: string;
  note: string;
}

export function normalizeDrcPhone(input: string): string | null {
  const compact = input.replace(/[\s.-]/g, "");
  let digits = compact;
  if (digits.startsWith("+")) digits = digits.slice(1);
  if (digits.startsWith("00243")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = `243${digits.slice(1)}`;
  if (!digits.startsWith("243")) digits = `243${digits}`;
  if (!/^243\d{9}$/.test(digits)) return null;
  return `+${digits}`;
}

export function createMobileMoneyIntent(input: {
  provider: string;
  phone: string;
  amount: number;
  currency: string;
  listingId?: string;
}): { ok: true; intent: MobileMoneyIntent } | { ok: false; error: string } {
  const provider = MOBILE_MONEY_PROVIDERS.find((item) => item.id === input.provider);
  if (!provider) {
    return {
      ok: false,
      error: "Choisissez Airtel Money, Orange Money ou M-Pesa.",
    };
  }
  const phone = normalizeDrcPhone(input.phone);
  if (!phone) {
    return {
      ok: false,
      error: "Numéro RDC attendu : +243 suivi de 9 chiffres.",
    };
  }
  if (!Number.isFinite(input.amount) || input.amount <= 0) {
    return { ok: false, error: "Indiquez un montant supérieur à zéro." };
  }
  return {
    ok: true,
    intent: {
      id: `mm_${Date.now().toString(36)}`,
      provider: provider.id,
      phone,
      amount: Math.round(input.amount * 100) / 100,
      currency: input.currency,
      listingId: input.listingId,
      status: "pending_provider",
      createdAt: new Date().toISOString(),
      note: "Aucun débit : l'opérateur mobile money n'est pas encore connecté.",
    },
  };
}
