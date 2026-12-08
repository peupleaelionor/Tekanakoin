export type SellerType = "producer" | "cooperative" | "buyer";
export type Quality = "fresh" | "dried" | "export" | "processed";

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  category: string;
  condition: Quality;
  quantity: number;
  unit: string;
  province: string;
  city: string;
  district: string;
  country: string;
  images: string[];
  status: string;
  createdAt: string;
  sellerType: SellerType;
  paymentMethods: string[];
  seller?: {
    name: string;
    avatar?: string;
    rating: number;
    memberSince: string;
  };
}

export const categoryLabels: Record<string, string> = {
  manioc: "Manioc",
  mais: "Maïs",
  cacao: "Cacao",
  cafe: "Café",
  fruits: "Fruits",
  legumes: "Légumes",
  huile_palme: "Huile de palme",
  intrants: "Intrants",
};

export const qualityLabels: Record<string, string> = {
  fresh: "Récolte fraîche",
  dried: "Séché",
  export: "Grade export",
  processed: "Transformé",
};

export const unitLabels: Record<string, string> = {
  kg: "kg",
  sac: "sac",
  tonne: "tonne",
  litre: "litre",
  regime: "régime",
  panier: "panier",
  carton: "carton",
};

export const sellerTypeLabels: Record<string, string> = {
  producer: "Producteur",
  cooperative: "Coopérative",
  buyer: "Acheteur",
};

export const paymentMethodLabels: Record<string, string> = {
  airtel_money: "Airtel Money",
  orange_money: "Orange Money",
  mpesa: "M-Pesa",
  cash: "Espèces à la livraison",
};

export const provinces = [
  "Kinshasa",
  "Kongo-Central",
  "Kwilu",
  "Équateur",
  "Tshopo",
  "Nord-Kivu",
  "Sud-Kivu",
  "Haut-Katanga",
  "Lualaba",
  "Kasaï",
  "Kasaï-Oriental",
  "Ituri",
  "Tanganyika",
  "Maniema",
] as const;

export const categories = [
  { id: "manioc", icon: "Leaf", color: "bg-lime-100 text-lime-800" },
  { id: "mais", icon: "Wheat", color: "bg-amber-100 text-amber-800" },
  { id: "cacao", icon: "Bean", color: "bg-orange-100 text-orange-900" },
  { id: "cafe", icon: "Coffee", color: "bg-yellow-100 text-yellow-900" },
  { id: "fruits", icon: "Apple", color: "bg-red-100 text-red-700" },
  { id: "legumes", icon: "Carrot", color: "bg-green-100 text-green-800" },
  { id: "huile_palme", icon: "Droplets", color: "bg-orange-100 text-orange-700" },
  { id: "intrants", icon: "Sprout", color: "bg-emerald-100 text-emerald-800" },
] as const;

const hours = (n: number) =>
  new Date(Date.now() - n * 60 * 60 * 1000).toISOString();

export const sampleListings: Listing[] = [
  {
    id: "1",
    title: "Cossettes de manioc séchées — lot coopérative",
    description:
      "Manioc séché au soleil, propre et trié, prêt pour la transformation ou la revente. Récolte de la saison en cours, stocké sous abri. Chargement possible en sacs de 50 kg. La coopérative peut grouper jusqu'à 2 tonnes par semaine.",
    price: 1800,
    currency: "CDF",
    category: "manioc",
    condition: "dried",
    quantity: 40,
    unit: "sac",
    province: "Kongo-Central",
    city: "Mbanza-Ngungu",
    district: "Centre",
    country: "CD",
    images: ["https://images.unsplash.com/photo-1598512752271-33f913a5af13?auto=format&fit=crop&w=1200&q=70"],
    status: "active",
    createdAt: hours(3),
    sellerType: "cooperative",
    paymentMethods: ["airtel_money", "cash"],
    seller: {
      name: "Coop. Bas-Fleuve",
      rating: 4.8,
      memberSince: "2023-04-12",
    },
  },
  {
    id: "2",
    title: "Maïs jaune grain — 12 tonnes",
    description:
      "Maïs jaune propre, humidité contrôlée, destiné aux meuneries et aux éleveurs. Disponible en sacs ou en vrac. Le producteur organise le regroupement vers Lubumbashi.",
    price: 320,
    currency: "USD",
    category: "mais",
    condition: "dried",
    quantity: 12,
    unit: "tonne",
    province: "Haut-Katanga",
    city: "Lubumbashi",
    district: "Kenya",
    country: "CD",
    images: ["https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=1200&q=70"],
    status: "active",
    createdAt: hours(8),
    sellerType: "producer",
    paymentMethods: ["mpesa", "airtel_money", "cash"],
    seller: {
      name: "Ferme Kalenga",
      rating: 4.6,
      memberSince: "2022-11-02",
    },
  },
  {
    id: "3",
    title: "Cacao fermenté grade export",
    description:
      "Fèves fermentées 6 jours puis séchées, destiné à l'export. Lot homogène, faible taux de moisissure. Certificat de coopérative disponible sur demande. Minimum 1 tonne.",
    price: 2200,
    currency: "USD",
    category: "cacao",
    condition: "export",
    quantity: 8,
    unit: "tonne",
    province: "Tshopo",
    city: "Kisangani",
    district: "Makiso",
    country: "CD",
    images: ["https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=1200&q=70"],
    status: "active",
    createdAt: hours(26),
    sellerType: "cooperative",
    paymentMethods: ["orange_money", "airtel_money"],
    seller: {
      name: "Coop. Cacao Tshopo",
      rating: 4.9,
      memberSince: "2021-08-19",
    },
  },
  {
    id: "4",
    title: "Café Arabica Kivu fully washed",
    description:
      "Arabica d'altitude, voie humide, récolte récente. Notes fruitées, adapté aux torréfacteurs en RDC et à l'export. Conditionné en sacs grain de 60 kg.",
    price: 4.5,
    currency: "USD",
    category: "cafe",
    condition: "export",
    quantity: 600,
    unit: "kg",
    province: "Sud-Kivu",
    city: "Bukavu",
    district: "Ibanda",
    country: "CD",
    images: ["https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1200&q=70"],
    status: "active",
    createdAt: hours(5),
    sellerType: "cooperative",
    paymentMethods: ["airtel_money", "orange_money", "mpesa"],
    seller: {
      name: "Coop. Kahuzi Café",
      rating: 5,
      memberSince: "2022-02-14",
    },
  },
  {
    id: "5",
    title: "Régimes de plantain mûr à point",
    description:
      "Plantain de jardin, régimes moyens, cueillis cette semaine. Idéal pour les marchés de Kinshasa. Livraison possible dans les communes sur accord.",
    price: 18,
    currency: "USD",
    category: "fruits",
    condition: "fresh",
    quantity: 80,
    unit: "regime",
    province: "Kinshasa",
    city: "Kinshasa",
    district: "Mont-Ngafula",
    country: "CD",
    images: ["https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=1200&q=70"],
    status: "active",
    createdAt: hours(2),
    sellerType: "producer",
    paymentMethods: ["airtel_money", "mpesa", "cash"],
    seller: {
      name: "Maman Grâce N.",
      rating: 4.7,
      memberSince: "2024-01-09",
    },
  },
  {
    id: "6",
    title: "Huile de palme rouge artisanale",
    description:
      "Huile rouge pressée à la main, non raffinée, en bidons de 20 litres. Goût traditionnel, pour cuisine et revente. Production hebdomadaire stable.",
    price: 1.6,
    currency: "USD",
    category: "huile_palme",
    condition: "processed",
    quantity: 500,
    unit: "litre",
    province: "Kwilu",
    city: "Kikwit",
    district: "Lukemi",
    country: "CD",
    images: ["https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1200&q=70"],
    status: "active",
    createdAt: hours(14),
    sellerType: "producer",
    paymentMethods: ["orange_money", "cash"],
    seller: {
      name: "Pressoir Lukemi",
      rating: 4.4,
      memberSince: "2023-07-30",
    },
  },
  {
    id: "7",
    title: "Haricots rouges secs",
    description:
      "Haricots rouges triés, secs, sans cailloux. Stock de coopérative pour commerçants de Goma et acheteurs de Kinshasa. Sacs de 50 kg.",
    price: 1.1,
    currency: "USD",
    category: "legumes",
    condition: "dried",
    quantity: 400,
    unit: "kg",
    province: "Nord-Kivu",
    city: "Goma",
    district: "Himbi",
    country: "CD",
    images: ["https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=1200&q=70"],
    status: "active",
    createdAt: hours(30),
    sellerType: "cooperative",
    paymentMethods: ["mpesa", "airtel_money"],
    seller: {
      name: "Coop. Virunga",
      rating: 4.5,
      memberSince: "2022-09-01",
    },
  },
  {
    id: "8",
    title: "Ananas pain de sucre",
    description:
      "Ananas sucrés, calibre moyen, récolte du matin. Vendus au panier de 8 fruits. Départ Boma, enlèvement sur place ou groupage vers Matadi.",
    price: 7,
    currency: "USD",
    category: "fruits",
    condition: "fresh",
    quantity: 200,
    unit: "panier",
    province: "Kongo-Central",
    city: "Boma",
    district: "Nzadi",
    country: "CD",
    images: ["https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=1200&q=70"],
    status: "active",
    createdAt: hours(6),
    sellerType: "producer",
    paymentMethods: ["airtel_money", "cash"],
    seller: {
      name: "Plantation Nzadi",
      rating: 4.3,
      memberSince: "2024-03-18",
    },
  },
  {
    id: "9",
    title: "Recherche 20 tonnes de maïs jaune",
    description:
      "Acheteur basé à Kinshasa cherche 20 tonnes de maïs jaune propre pour une meunerie. Enlèvement possible à Lubumbashi ou Kisangani. Prix proposé indicatif, à confirmer selon humidité.",
    price: 300,
    currency: "USD",
    category: "mais",
    condition: "dried",
    quantity: 20,
    unit: "tonne",
    province: "Kinshasa",
    city: "Kinshasa",
    district: "Gombe",
    country: "CD",
    images: ["https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=70"],
    status: "active",
    createdAt: hours(10),
    sellerType: "buyer",
    paymentMethods: ["airtel_money", "orange_money", "mpesa"],
    seller: {
      name: "Minoterie Fleuve",
      rating: 4.6,
      memberSince: "2023-12-05",
    },
  },
];

export const sampleConversations = [
  {
    id: "conv-1",
    participant: { name: "Coop. Bas-Fleuve", avatar: null },
    lastMessage: "Les 40 sacs sont prêts. Vous payez par Airtel Money ?",
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    unread: 2,
    listingTitle: "Cossettes de manioc séchées",
  },
  {
    id: "conv-2",
    participant: { name: "Coop. Kahuzi Café", avatar: null },
    lastMessage: "Oui, le lot de 600 kg est encore disponible.",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    unread: 0,
    listingTitle: "Café Arabica Kivu",
  },
  {
    id: "conv-3",
    participant: { name: "Ferme Kalenga", avatar: null },
    lastMessage: "On peut charger 6 tonnes cette semaine.",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    unread: 1,
    listingTitle: "Maïs jaune grain",
  },
];

export const sampleMessages = [
  {
    id: "msg-1",
    senderId: "other",
    text: "Mbote, je suis intéressé par vos cossettes de manioc.",
    timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  },
  {
    id: "msg-2",
    senderId: "me",
    text: "Bonjour. Oui, 40 sacs de 50 kg sont disponibles à Mbanza-Ngungu.",
    timestamp: new Date(Date.now() - 55 * 60 * 1000).toISOString(),
  },
  {
    id: "msg-3",
    senderId: "other",
    text: "Le prix de 1 800 CDF le kilo est ferme ?",
    timestamp: new Date(Date.now() - 50 * 60 * 1000).toISOString(),
  },
  {
    id: "msg-4",
    senderId: "me",
    text: "Oui pour ce lot. On accepte Airtel Money ou le cash à l'enlèvement.",
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
  },
  {
    id: "msg-5",
    senderId: "other",
    text: "Je prépare le paiement Airtel. Vous confirmez le numéro ?",
    timestamp: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
  },
  {
    id: "msg-6",
    senderId: "me",
    text: "Les 40 sacs sont prêts. Vous payez par Airtel Money ?",
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
];
