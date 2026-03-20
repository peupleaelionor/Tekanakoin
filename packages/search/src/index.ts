import { MeiliSearch, type SearchParams, type SearchResponse } from "meilisearch";

const MEILISEARCH_HOST = process.env.MEILISEARCH_HOST || "http://localhost:7700";
const MEILISEARCH_KEY = process.env.MEILISEARCH_API_KEY || "";

export const searchClient = new MeiliSearch({
  host: MEILISEARCH_HOST,
  apiKey: MEILISEARCH_KEY,
});

export interface ListingSearchDocument {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  category: string;
  city: string;
  district: string;
  country: string;
  condition: string;
  images: string[];
  status: string;
  createdAt: string;
}

const LISTINGS_INDEX = "listings";

export async function initializeSearchIndex(): Promise<void> {
  const index = searchClient.index(LISTINGS_INDEX);
  await index.updateSettings({
    searchableAttributes: ["title", "description", "city", "district", "category"],
    filterableAttributes: ["category", "city", "country", "price", "condition", "status"],
    sortableAttributes: ["price", "createdAt"],
    rankingRules: ["words", "typo", "proximity", "attribute", "sort", "exactness"],
  });
}

export async function indexListing(doc: ListingSearchDocument): Promise<void> {
  const index = searchClient.index(LISTINGS_INDEX);
  await index.addDocuments([doc]);
}

export async function searchListings(
  query: string,
  options?: {
    filters?: string;
    sort?: string[];
    limit?: number;
    offset?: number;
  }
): Promise<SearchResponse<ListingSearchDocument>> {
  const index = searchClient.index(LISTINGS_INDEX);
  const params: SearchParams = {
    filter: options?.filters,
    sort: options?.sort,
    limit: options?.limit ?? 20,
    offset: options?.offset ?? 0,
  };
  return index.search<ListingSearchDocument>(query, params);
}

export async function removeListing(id: string): Promise<void> {
  const index = searchClient.index(LISTINGS_INDEX);
  await index.deleteDocument(id);
}
