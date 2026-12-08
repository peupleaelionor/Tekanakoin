import { NextResponse } from "next/server";
import { createListing, searchListings } from "@/lib/listings-repo";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const result = await searchListings({
    q: url.searchParams.get("q") || undefined,
    category: url.searchParams.get("category") || undefined,
    city: url.searchParams.get("city") || undefined,
    condition: url.searchParams.get("condition") || undefined,
    sort: url.searchParams.get("sort") || undefined,
  });
  return NextResponse.json(result);
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body.title !== "string" || !body.title.trim()) {
    return NextResponse.json({ ok: false, error: "Le titre est obligatoire." }, { status: 400 });
  }
  const price = Number(body.price);
  if (!Number.isFinite(price) || price <= 0) {
    return NextResponse.json({ ok: false, error: "Indiquez un prix valide." }, { status: 400 });
  }
  if (typeof body.city !== "string" || !body.city.trim()) {
    return NextResponse.json({ ok: false, error: "Indiquez la ville." }, { status: 400 });
  }
  const images = Array.isArray(body.images)
    ? body.images.filter((item: unknown) => typeof item === "string").slice(0, 6)
    : [];
  const result = await createListing({
    title: body.title.trim().slice(0, 140),
    description: String(body.description || "").slice(0, 4000),
    price,
    currency: body.currency === "USD" ? "USD" : "CDF",
    category: String(body.category || "manioc"),
    quality: String(body.quality || "fresh"),
    quantity: Number(body.quantity) || 1,
    unit: String(body.unit || "kg"),
    province: String(body.province || ""),
    city: body.city.trim(),
    district: String(body.district || ""),
    sellerType: String(body.sellerType || "producer"),
    paymentMethods: Array.isArray(body.paymentMethods)
      ? body.paymentMethods.filter((item: unknown) => typeof item === "string")
      : [],
    images,
  });
  return NextResponse.json({ ok: true, ...result });
}
