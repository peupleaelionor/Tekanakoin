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

// Webhook endpoint for Stripe
// TODO: Verify stripe-signature header using stripe.webhooks.constructEvent before processing
app.post("/api/v1/webhooks/stripe", express.raw({ type: "application/json" }), (_req, res) => {
  res.json({ received: true });
});

app.listen(PORT, () => {
  console.log(`🚀 SOZANDO API running on port ${PORT}`);
});
