import type { Listing } from "@/lib/market/types";

export type Spot = {
  lat: number;
  lng: number;
  zoom: number;
  /** Quartier ou commune, sans la province. */
  name: string;
  precision: "quartier" | "commune" | "ville";
};

type Seed = {
  test: string;
  lat: number;
  lng: number;
  name: string;
  zoom: number;
  precision: Spot["precision"];
};

/** Quartiers et communes. Le plus long mot-clé gagne (Cité du Fleuve avant Limete). */
const SEEDS: Seed[] = [
  { test: "cite du fleuve", lat: -4.3482, lng: 15.3924, name: "Cité du Fleuve, Limete", zoom: 15, precision: "quartier" },
  { test: "ecuries", lat: -4.3396, lng: 15.2468, name: "des Écuries, Ngaliema", zoom: 15, precision: "quartier" },
  { test: "cite verte", lat: -4.3584, lng: 15.2586, name: "Cité Verte", zoom: 14, precision: "quartier" },
  { test: "kasa-vubu", lat: -4.3378, lng: 15.2916, name: "Kasa-Vubu", zoom: 14, precision: "commune" },
  { test: "kasa vubu", lat: -4.3378, lng: 15.2916, name: "Kasa-Vubu", zoom: 14, precision: "commune" },
  { test: "bandalungwa", lat: -4.3436, lng: 15.2774, name: "Bandalungwa", zoom: 14, precision: "commune" },
  { test: "bandal", lat: -4.3436, lng: 15.2774, name: "Bandalungwa", zoom: 14, precision: "commune" },
  { test: "kintambo", lat: -4.3308, lng: 15.2672, name: "Kintambo", zoom: 14, precision: "commune" },
  { test: "lingwala", lat: -4.3226, lng: 15.2988, name: "Lingwala", zoom: 14, precision: "commune" },
  { test: "barumbu", lat: -4.3204, lng: 15.3182, name: "Barumbu", zoom: 14, precision: "commune" },
  { test: "binza pigeon", lat: -4.362, lng: 15.232, name: "Binza Pigeon, Ngaliema", zoom: 15, precision: "quartier" },
  { test: "gombe", lat: -4.3036, lng: 15.3134, name: "Gombe", zoom: 14, precision: "commune" },
  { test: "kalamu", lat: -4.3412, lng: 15.3218, name: "Kalamu", zoom: 14, precision: "commune" },
  { test: "limete", lat: -4.3558, lng: 15.3486, name: "Limete", zoom: 13, precision: "commune" },
  { test: "matete", lat: -4.3716, lng: 15.3408, name: "Matete", zoom: 14, precision: "commune" },
  { test: "masina", lat: -4.3834, lng: 15.3912, name: "Masina", zoom: 13, precision: "commune" },
  { test: "ndjili", lat: -4.4082, lng: 15.3746, name: "Ndjili", zoom: 14, precision: "commune" },
  { test: "lemba", lat: -4.3978, lng: 15.3176, name: "Lemba", zoom: 14, precision: "commune" },
  { test: "ngaba", lat: -4.3886, lng: 15.3194, name: "Ngaba", zoom: 14, precision: "commune" },
  { test: "makala", lat: -4.3784, lng: 15.3086, name: "Makala", zoom: 14, precision: "commune" },
  { test: "selembao", lat: -4.3682, lng: 15.2684, name: "Selembao", zoom: 14, precision: "commune" },
  { test: "mont-ngafula", lat: -4.428, lng: 15.246, name: "Mont-Ngafula", zoom: 13, precision: "commune" },
  { test: "kisenso", lat: -4.4186, lng: 15.338, name: "Kisenso", zoom: 14, precision: "commune" },
  { test: "kimbanseke", lat: -4.4412, lng: 15.3614, name: "Kimbanseke", zoom: 13, precision: "commune" },
  { test: "nsele", lat: -4.378, lng: 15.512, name: "N'sele", zoom: 12, precision: "commune" },
  { test: "maluku", lat: -4.19, lng: 15.56, name: "Maluku", zoom: 12, precision: "commune" },
  { test: "ngiri-ngiri", lat: -4.354, lng: 15.288, name: "Ngiri-Ngiri", zoom: 15, precision: "commune" },
];

/** Chef-lieu, quand l’annonce ne dit qu’une province. */
const PROVINCE_CITY: Record<string, { lat: number; lng: number; name: string }> = {
  Kinshasa: { lat: -4.327, lng: 15.313, name: "Kinshasa" },
  "Kongo-Central": { lat: -5.816, lng: 13.459, name: "Matadi" },
  Kwango: { lat: -4.914, lng: 17.049, name: "Kenge" },
  Kwilu: { lat: -5.041, lng: 18.817, name: "Kikwit" },
  "Mai-Ndombe": { lat: -1.95, lng: 18.267, name: "Inongo" },
  Kasaï: { lat: -6.416, lng: 20.8, name: "Tshikapa" },
  "Kasaï-Central": { lat: -5.896, lng: 22.417, name: "Kananga" },
  "Kasaï-Oriental": { lat: -6.136, lng: 23.589, name: "Mbuji-Mayi" },
  Lomami: { lat: -6.138, lng: 24.482, name: "Kabinda" },
  Sankuru: { lat: -4.969, lng: 23.434, name: "Lusambo" },
  Maniema: { lat: -2.95, lng: 25.95, name: "Kindu" },
  "Sud-Kivu": { lat: -2.508, lng: 28.86, name: "Bukavu" },
  "Nord-Kivu": { lat: -1.679, lng: 29.228, name: "Goma" },
  Ituri: { lat: 1.559, lng: 30.252, name: "Bunia" },
  "Haut-Uele": { lat: 2.774, lng: 27.616, name: "Isiro" },
  "Bas-Uele": { lat: 2.785, lng: 24.73, name: "Buta" },
  Tshopo: { lat: 0.515, lng: 25.191, name: "Kisangani" },
  Mongala: { lat: 2.151, lng: 21.517, name: "Lisala" },
  "Nord-Ubangi": { lat: 4.283, lng: 21.017, name: "Gbadolite" },
  "Sud-Ubangi": { lat: 3.256, lng: 19.772, name: "Gemena" },
  Équateur: { lat: 0.048, lng: 18.26, name: "Mbandaka" },
  Tshuapa: { lat: -0.281, lng: 20.879, name: "Boende" },
  Tanganyika: { lat: -5.947, lng: 29.194, name: "Kalemie" },
  "Haut-Lomami": { lat: -8.735, lng: 24.998, name: "Kamina" },
  Lualaba: { lat: -10.717, lng: 25.472, name: "Kolwezi" },
  "Haut-Katanga": { lat: -11.66, lng: 27.479, name: "Lubumbashi" },
};

function fold(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function shift(id: string, spread: number) {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const u = (h >>> 0) / 4294967295;
  const v = ((h >>> 11) % 997) / 997;
  return { lat: (u - 0.5) * spread, lng: (v - 0.5) * spread };
}

export function placeFor(listing: Pick<Listing, "id" | "area" | "province">): Spot {
  const hay = fold(`${listing.area} ${listing.province}`);
  const seed = [...SEEDS].sort((a, b) => b.test.length - a.test.length).find((item) => hay.includes(item.test));
  const city = PROVINCE_CITY[listing.province] ?? PROVINCE_CITY.Kinshasa;
  const base = seed ?? {
    lat: city.lat,
    lng: city.lng,
    name: listing.area && fold(listing.area) !== fold(listing.province) ? listing.area : city.name,
    zoom: seed ? 14 : listing.province === "Kinshasa" ? 12 : 11,
    precision: "ville" as const,
  };
  const spread = base.precision === "ville" ? 0.02 : base.precision === "commune" ? 0.008 : 0.004;
  const moved = shift(listing.id, spread);
  return {
    lat: Math.round((base.lat + moved.lat) * 1e5) / 1e5,
    lng: Math.round((base.lng + moved.lng) * 1e5) / 1e5,
    zoom: base.zoom,
    name: base.name,
    precision: base.precision,
  };
}

export function sameNeighborhood(a: Pick<Listing, "id" | "area" | "province">, b: Pick<Listing, "id" | "area" | "province">) {
  if (a.id === b.id) return false;
  const left = placeFor(a);
  const right = placeFor(b);
  if (left.precision === "ville" || right.precision === "ville") return false;
  return left.name === right.name;
}

export function osmHref(spot: Spot) {
  return `https://www.openstreetmap.org/?mlat=${spot.lat}&mlon=${spot.lng}#map=${spot.zoom}/${spot.lat}/${spot.lng}`;
}

export function placeLabel(listing: Pick<Listing, "id" | "area" | "province">) {
  const spot = placeFor(listing);
  return spot.name === listing.province ? listing.province : `${spot.name}, ${listing.province}`;
}
