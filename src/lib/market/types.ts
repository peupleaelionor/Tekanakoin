export type Currency = "USD" | "CDF";
export type SellerKind = "particulier" | "professionnel";
export type Condition = "Neuf" | "Comme neuf" | "Bon état" | "À réviser";
export type PayMethod = "place" | "airtel" | "orange" | "mpesa";
export type Badge = "Nouveau" | "Urgent" | "Pro" | "Livraison";
export type ReportReason = "scam" | "sold" | "photo";
export type Profile = { name: string; phone: string };

export type Seller = {
  id: string;
  name: string;
  kind: SellerKind;
  phone: string;
};

export type Listing = {
  id: string;
  title: string;
  price: number | null;
  currency: Currency;
  /** Ancien prix affiché, même monnaie. Jamais inventé. */
  was?: number;
  priceNote?: string;
  category: string;
  condition: Condition;
  province: string;
  city: string;
  area: string;
  description: string;
  photos: string[];
  seller: Seller;
  pay: PayMethod[];
  postedAt: number;
  badges: Badge[];
  similar: string[];
  negotiable?: boolean;
  details?: { label: string; value: string }[];
};

export type AlertItem = {
  id: string;
  q: string;
  category: string;
  province: string;
  createdAt: number;
};

export type Offer = {
  id: string;
  listingId: string;
  amount: number;
  currency: Currency;
  note: string;
  createdAt: number;
};

export type ChatMessage = {
  id: string;
  from: "me";
  text: string;
  at: number;
};

export type Thread = {
  id: string;
  listingId: string;
  messages: ChatMessage[];
};

export type MisoAsk = {
  id: string;
  listingId: string;
  area: string;
  start: number;
  priceFc: number;
  free: boolean;
};

export type MarketData = {
  saved: string[];
  follows: string[];
  hidden: string[];
  reports: { id: string; reason: ReportReason; at: number }[];
  alerts: AlertItem[];
  offers: Offer[];
  threads: Thread[];
  views: { id: string; at: number }[];
  shares: { id: string; at: number }[];
  mine: Listing[];
  alertsSeenAt: number;
  profile: Profile;
  miso: MisoAsk[];
};
