import { NextResponse } from "next/server";
import { getListing } from "@/lib/listings-repo";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const listing = await getListing(id);
  if (!listing) {
    return NextResponse.json({ error: "Annonce introuvable." }, { status: 404 });
  }
  return NextResponse.json({ listing });
}
