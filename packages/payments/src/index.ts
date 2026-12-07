import Stripe from "stripe";
import {
  MOBILE_MONEY_PROVIDERS,
  createMobileMoneyIntent,
  normalizeDrcPhone,
} from "./mobile-money";

export {
  MOBILE_MONEY_PROVIDERS,
  createMobileMoneyIntent,
  normalizeDrcPhone,
};
export type { MobileMoneyIntent, MobileMoneyProvider } from "./mobile-money";

function getStripeClient(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error(
      "STRIPE_SECRET_KEY environment variable is required. Set it before initializing the payments module."
    );
  }
  return new Stripe(key, {
    apiVersion: "2024-06-20",
  });
}

let _stripe: Stripe | null = null;

function getStripe(): Stripe {
  if (!_stripe) {
    _stripe = getStripeClient();
  }
  return _stripe;
}

export { getStripe as stripe };

export async function createConnectAccount(params: {
  email: string;
  country: string;
  businessType?: Stripe.AccountCreateParams.BusinessType;
}): Promise<Stripe.Account> {
  return getStripe().accounts.create({
    type: "express",
    email: params.email,
    country: params.country,
    business_type: params.businessType ?? "individual",
    capabilities: {
      card_payments: { requested: true },
      transfers: { requested: true },
    },
  });
}

export async function createConnectAccountLink(
  accountId: string,
  refreshUrl: string,
  returnUrl: string
): Promise<Stripe.AccountLink> {
  return getStripe().accountLinks.create({
    account: accountId,
    refresh_url: refreshUrl,
    return_url: returnUrl,
    type: "account_onboarding",
  });
}

export async function createCheckoutSession(params: {
  priceAmount: number;
  currency: string;
  listingTitle: string;
  sellerId: string;
  buyerEmail: string;
  successUrl: string;
  cancelUrl: string;
  metadata?: Record<string, string>;
}): Promise<Stripe.Checkout.Session> {
  return getStripe().checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: params.currency.toLowerCase(),
          product_data: { name: params.listingTitle },
          unit_amount: params.priceAmount,
        },
        quantity: 1,
      },
    ],
    success_url: params.successUrl,
    cancel_url: params.cancelUrl,
    customer_email: params.buyerEmail,
    metadata: params.metadata ?? {},
  });
}

export async function createPayout(params: {
  amount: number;
  currency: string;
  stripeAccountId: string;
}): Promise<Stripe.Payout> {
  return getStripe().payouts.create(
    { amount: params.amount, currency: params.currency.toLowerCase() },
    { stripeAccount: params.stripeAccountId }
  );
}

export function constructWebhookEvent(
  payload: string | Buffer,
  signature: string,
  secret: string
): Stripe.Event {
  return getStripe().webhooks.constructEvent(payload, signature, secret);
}
