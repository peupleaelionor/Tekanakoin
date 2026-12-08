import { NextResponse } from "next/server";
import { getPrisma } from "@tekanakoin/database";
import { createMobileMoneyIntent } from "@/lib/mobile-money";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }
  const result = createMobileMoneyIntent({
    provider: String(body.provider || ""),
    phone: String(body.phone || ""),
    amount: Number(body.amount),
    currency: String(body.currency || "CDF"),
    listingId: body.listingId ? String(body.listingId) : undefined,
  });
  if (!result.ok) {
    return NextResponse.json(result, { status: 400 });
  }

  const prisma = getPrisma();
  if (prisma) {
    try {
      const saved = await prisma.mobileMoneyIntent.create({
        data: {
          provider: result.intent.provider,
          phone: result.intent.phone,
          amount: result.intent.amount,
          currency: result.intent.currency,
          listingId: result.intent.listingId,
          status: "pending_provider",
        },
      });
      result.intent.id = saved.id;
    } catch (error) {
      console.error("mobile money persist", error);
    }
  }

  return NextResponse.json(result);
}
