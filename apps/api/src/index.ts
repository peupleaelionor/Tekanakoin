import express from "express";
import cors from "cors";
import { createMobileMoneyIntent } from "@mabeleshop/payments";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "tekanakoin-api", timestamp: new Date().toISOString() });
});

// API routes placeholders
app.get("/api/v1/listings", (_req, res) => {
  res.json({ data: [], total: 0, page: 1, limit: 20 });
});

app.get("/api/v1/listings/:id", (req, res) => {
  res.json({ data: null, message: `Listing ${req.params.id} not found` });
});

app.post("/api/v1/listings", (_req, res) => {
  res.status(201).json({ message: "Listing creation endpoint" });
});

app.post("/api/v1/payments/mobile-money", (req, res) => {
  const result = createMobileMoneyIntent({
    provider: String(req.body?.provider ?? ""),
    phone: String(req.body?.phone ?? ""),
    amount: Number(req.body?.amount),
    currency: String(req.body?.currency ?? "CDF"),
    listingId: req.body?.listingId ? String(req.body.listingId) : undefined,
  });
  if (!result.ok) {
    res.status(400).json({ error: result.error });
    return;
  }
  res.status(202).json(result.intent);
});

app.get("/api/v1/search", (req, res) => {
  const q = req.query.q || "";
  res.json({ query: q, results: [], total: 0 });
});

app.get("/api/v1/categories", (_req, res) => {
  res.json({
    data: [
      { id: "manioc", name: "Manioc", slug: "manioc", icon: "🌿" },
      { id: "mais", name: "Maïs", slug: "mais", icon: "🌽" },
      { id: "cacao", name: "Cacao", slug: "cacao", icon: "🍫" },
      { id: "cafe", name: "Café", slug: "cafe", icon: "☕" },
      { id: "fruits", name: "Fruits", slug: "fruits", icon: "🍍" },
      { id: "legumes", name: "Légumes", slug: "legumes", icon: "🥕" },
      { id: "huile_palme", name: "Huile de palme", slug: "huile_palme", icon: "🫙" },
      { id: "intrants", name: "Intrants", slug: "intrants", icon: "🌱" },
    ],
  });
});

// Webhook endpoint for Stripe - uses raw body for signature verification
app.post("/api/v1/webhooks/stripe", express.raw({ type: "application/json" }), (req, res) => {
  const sig = req.headers["stripe-signature"];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!sig || !webhookSecret) {
    res.status(400).json({ error: "Missing stripe-signature header or webhook secret" });
    return;
  }

  try {
    // Verify the webhook signature to ensure it came from Stripe
    const { constructWebhookEvent } = require("@mabeleshop/payments");
    const event = constructWebhookEvent(req.body, sig as string, webhookSecret);
    console.log(`[Stripe Webhook] Received event: ${event.type}`);
    res.json({ received: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error(`[Stripe Webhook] Signature verification failed: ${message}`);
    res.status(400).json({ error: "Webhook signature verification failed" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Tekanakoin API running on port ${PORT}`);
});
