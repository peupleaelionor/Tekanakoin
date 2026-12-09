import { getPrisma } from "@tekanakoin/database";
import {
  sampleListings,
  type Listing,
  type Quality,
  type SellerType,
} from "./sample-data";

type Memory = { listings: Listing[] };
const bucket = globalThis as unknown as { tekanakoinListings?: Memory };

function memory(): Memory {
  if (!bucket.tekanakoinListings) bucket.tekanakoinListings = { listings: [] };
  return bucket.tekanakoinListings;
}

export type ListingQuery = {
  q?: string;
  category?: string;
  city?: string;
  condition?: string;
  sort?: string;
};

export type NewListingInput = {
  title: string;
  description: string;
  price: number;
  currency: string;
  category: string;
  quality: string;
  quantity: number;
  unit: string;
  province: string;
  city: string;
  district: string;
  sellerType: string;
  paymentMethods: string[];
  images: string[];
};

function match(listing: Listing, query: ListingQuery) {
  if (query.category && query.category !== "all" && listing.category !== query.category) {
    return false;
  }
  if (query.city && query.city !== "all" && listing.city.toLowerCase() !== query.city.toLowerCase()) {
    return false;
  }
  if (query.condition && query.condition !== "all" && listing.condition !== query.condition) {
    return false;
  }
  if (query.q) {
    const hay = `${listing.title} ${listing.description} ${listing.city}`.toLowerCase();
    if (!hay.includes(query.q.toLowerCase())) return false;
  }
  return true;
}

function visible(items: Listing[]) {
  if (process.env.SHOW_DEMO === "false") return items.filter((item) => !item.isDemo);
  return items;
}

function sortList(items: Listing[], sort?: string) {
  const copy = [...items];
  if (sort === "price_asc") copy.sort((a, b) => a.price - b.price);
  else if (sort === "price_desc") copy.sort((a, b) => b.price - a.price);
  else copy.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  return copy;
}

function fromRow(row: {
  id: string;
  title: string;
  description: string;
  price: { toString(): string } | number;
  currency: string;
  agriCategory: string | null;
  quality: string | null;
  quantity: { toString(): string } | number | null;
  unit: string | null;
  province: string | null;
  city: string | null;
  district: string | null;
  country: string | null;
  images: string[];
  status: string;
  createdAt: Date;
  sellerType: string | null;
  paymentMethods: string[];
  user?: { name: string | null; createdAt: Date } | null;
}): Listing {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    price: Number(row.price),
    currency: row.currency,
    category: row.agriCategory || "autres",
    condition: (row.quality || "fresh") as Quality,
    quantity: Number(row.quantity || 1),
    unit: row.unit || "kg",
    province: row.province || "",
    city: row.city || "",
    district: row.district || "",
    country: row.country || "CD",
    images: row.images || [],
    status: String(row.status).toLowerCase(),
    createdAt: row.createdAt.toISOString(),
    sellerType: (row.sellerType || "producer") as SellerType,
    paymentMethods: row.paymentMethods || [],
    seller: row.user
      ? {
          name: row.user.name || "Vendeur Tekanakoin",
          rating: 5,
          memberSince: row.user.createdAt.toISOString(),
        }
      : undefined,
  };
}

export async function searchListings(query: ListingQuery) {
  const prisma = getPrisma();
  if (prisma) {
    try {
      const rows = await prisma.listing.findMany({
        where: { status: "ACTIVE" },
        include: { user: true },
        orderBy: { createdAt: "desc" },
        take: 100,
      });
      return {
        listings: sortList(rows.map(fromRow).filter((item) => match(item, query)), query.sort),
        source: "database" as const,
      };
    } catch (error) {
      console.error("searchListings", error);
    }
  }
  const all = visible([...memory().listings, ...sampleListings]);
  return {
    listings: sortList(all.filter((item) => match(item, query)), query.sort),
    source: "memory" as const,
  };
}

export async function getListing(id: string) {
  const prisma = getPrisma();
  if (prisma) {
    try {
      const row = await prisma.listing.findUnique({
        where: { id },
        include: { user: true },
      });
      if (row) return fromRow(row);
    } catch (error) {
      console.error("getListing", error);
    }
  }
  const found =
    memory().listings.find((item) => item.id === id) ||
    sampleListings.find((item) => item.id === id) ||
    null;
  if (found?.isDemo && process.env.SHOW_DEMO === "false") return null;
  return found;
}

export async function createListing(input: NewListingInput) {
  const draft: Listing = {
    id: `local_${Date.now().toString(36)}`,
    title: input.title,
    description: input.description,
    price: input.price,
    currency: input.currency || "CDF",
    category: input.category,
    condition: (input.quality || "fresh") as Quality,
    quantity: input.quantity,
    unit: input.unit,
    province: input.province,
    city: input.city,
    district: input.district,
    country: "CD",
    images: input.images,
    status: "active",
    createdAt: new Date().toISOString(),
    sellerType: (input.sellerType || "producer") as SellerType,
    paymentMethods: input.paymentMethods,
    seller: { name: "Annonce Tekanakoin", rating: 5, memberSince: new Date().toISOString() },
  };

  const prisma = getPrisma();
  if (prisma) {
    try {
      const user = await prisma.user.upsert({
        where: { email: "annonces@tekanakoin.cd" },
        update: {},
        create: {
          email: "annonces@tekanakoin.cd",
          name: "Annonces Tekanakoin",
          country: "CD",
        },
      });
      const row = await prisma.listing.create({
        data: {
          userId: user.id,
          title: input.title,
          description: input.description || input.title,
          price: input.price,
          currency: input.currency || "CDF",
          category: "OTHER",
          condition: "GOOD",
          city: input.city,
          district: input.district || null,
          country: "CD",
          images: input.images,
          status: "ACTIVE",
          agriCategory: input.category,
          quantity: input.quantity,
          unit: input.unit,
          province: input.province,
          sellerType: input.sellerType,
          quality: input.quality,
          paymentMethods: input.paymentMethods,
        },
        include: { user: true },
      });
      return { listing: fromRow(row), source: "database" as const };
    } catch (error) {
      console.error("createListing", error);
    }
  }

  memory().listings.unshift(draft);
  return { listing: draft, source: "memory" as const };
}
