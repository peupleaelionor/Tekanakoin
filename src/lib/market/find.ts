import MiniSearch from "minisearch";
import type { Listing } from "@/lib/market/types";

function fold(term: string) {
  return term
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/** MiniSearch : fautes de frappe, préfixe, accents. L’ordre renvoyé est la pertinence. */
export function searchListings(list: Listing[], q: string, label: (category: string) => string): Listing[] {
  const query = q.trim();
  if (!query) return list;
  const mini = new MiniSearch({
    idField: "id",
    fields: ["title", "area", "city", "province", "seller", "category", "text", "similar"],
    storeFields: ["id"],
    processTerm: (term) => fold(term),
    searchOptions: {
      boost: { title: 4, area: 3, category: 2, similar: 2, seller: 1 },
      fuzzy: 0.2,
      prefix: true,
      combineWith: "AND",
    },
  });
  mini.addAll(
    list.map((l) => ({
      id: l.id,
      title: l.title,
      area: l.area,
      city: l.city,
      province: l.province,
      seller: l.seller.name,
      category: label(l.category),
      text: l.description,
      similar: l.similar.join(" "),
    })),
  );
  const byId = new Map(list.map((l) => [l.id, l]));
  return mini
    .search(query)
    .map((hit) => byId.get(String(hit.id)))
    .filter((l): l is Listing => Boolean(l));
}
