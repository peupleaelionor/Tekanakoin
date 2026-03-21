import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "sozando-api", timestamp: new Date().toISOString() });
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

app.get("/api/v1/search", (req, res) => {
  const q = req.query.q || "";
  res.json({ query: q, results: [], total: 0 });
});

app.get("/api/v1/categories", (_req, res) => {
  res.json({
    data: [
      { id: "1", name: "Vehicles", slug: "vehicles", icon: "🚗" },
      { id: "2", name: "Real Estate", slug: "real-estate", icon: "🏠" },
      { id: "3", name: "Phones", slug: "phones", icon: "📱" },
      { id: "4", name: "Electronics", slug: "electronics", icon: "💻" },
      { id: "5", name: "Fashion", slug: "fashion", icon: "👗" },
      { id: "6", name: "Services", slug: "services", icon: "🔧" },
      { id: "7", name: "Furniture", slug: "furniture", icon: "🪑" },
      { id: "8", name: "Other", slug: "other", icon: "📦" },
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
    const { constructWebhookEvent } = require("@sozando/payments");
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
  console.log(`🚀 SOZANDO API running on port ${PORT}`);
});
