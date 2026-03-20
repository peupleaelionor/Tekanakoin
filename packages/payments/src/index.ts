import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2024-06-20",
});

export { stripe };

export async function createConnectAccount(params: {
  email: string;
  country: string;
  businessType?: Stripe.AccountCreateParams.BusinessType;
}): Promise<Stripe.Account> {
  return stripe.accounts.create({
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
  return stripe.accountLinks.create({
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
  return stripe.checkout.sessions.create({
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
  return stripe.payouts.create(
    { amount: params.amount, currency: params.currency.toLowerCase() },
    { stripeAccount: params.stripeAccountId }
  );
}

export function constructWebhookEvent(
  payload: string | Buffer,
  signature: string,
  secret: string
): Stripe.Event {
  return stripe.webhooks.constructEvent(payload, signature, secret);
}
