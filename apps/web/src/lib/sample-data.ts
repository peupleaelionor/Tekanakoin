export type SellerType =
  | "individual"
  | "pro"
  | "producer"
  | "cooperative"
  | "buyer";
export type Quality =
  | "new"
  | "good"
  | "fair"
  | "for_parts"
  | "offer"
  | "fresh"
  | "dried"
  | "export"
  | "processed";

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
  mode: "Mode & Accessoires",
  hightech: "Téléphones & High-Tech",
  vehicules: "Véhicules",
  immobilier: "Immobilier",
  emploi: "Emploi",
  services: "Services",
  maison: "Maison & Mobilier",
  agricole: "Agricole & Alimentation",
  loisirs: "Loisirs",
  autres: "Autres",
};

export const qualityLabels: Record<string, string> = {
  new: "Neuf",
  good: "Bon état",
  fair: "Satisfaisant",
  for_parts: "Pour pièces",
  offer: "Offre",
  fresh: "Récolte fraîche",
  dried: "Séché",
  export: "Grade export",
  processed: "Transformé",
};

export const unitLabels: Record<string, string> = {
  piece: "pièce",
  annonce: "annonce",
  mois: "mois",
  kg: "kg",
  sac: "sac",
  tonne: "tonne",
  litre: "litre",
  regime: "régime",
  panier: "panier",
  carton: "carton",
};

export const sellerTypeLabels: Record<string, string> = {
  individual: "Particulier",
  pro: "Professionnel",
  producer: "Producteur",
  cooperative: "Coopérative",
  buyer: "Acheteur",
};

export const paymentMethodLabels: Record<string, string> = {
  airtel_money: "Airtel Money",
  orange_money: "Orange Money",
  mpesa: "M-Pesa",
  cash: "Espèces à la remise",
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
  { id: "mode", icon: "Shirt" },
  { id: "hightech", icon: "Smartphone" },
  { id: "vehicules", icon: "Car" },
  { id: "immobilier", icon: "Home" },
  { id: "emploi", icon: "Briefcase" },
  { id: "services", icon: "Wrench" },
  { id: "maison", icon: "Sofa" },
  { id: "agricole", icon: "Wheat" },
  { id: "loisirs", icon: "Dumbbell" },
  { id: "autres", icon: "LayoutGrid" },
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
    category: "agricole",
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
    category: "agricole",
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
    category: "agricole",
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
    category: "agricole",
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
    category: "agricole",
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
    category: "agricole",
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
    category: "agricole",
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
    category: "agricole",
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
    category: "agricole",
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

  {
    id: "10",
    title: "Baskets blanches pointure 42",
    description: "Portées quelques fois, semelles propres. Remise à Gombe, paiement Airtel Money ou espèces.",
    price: 45,
    currency: "USD",
    category: "mode",
    condition: "good",
    quantity: 1,
    unit: "piece",
    province: "Kinshasa",
    city: "Kinshasa",
    district: "Gombe",
    country: "CD",
    images: ["https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=70"],
    status: "active",
    createdAt: hours(2),
    sellerType: "individual",
    paymentMethods: ["airtel_money", "cash"],
    seller: { name: "Grace M.", rating: 4.9, memberSince: "2024-06-01" },
  },
  {
    id: "11",
    title: "iPhone 13 128 Go, débloqué",
    description: "Téléphone en bon état, batterie correcte, vendu avec chargeur. Visible à Lubumbashi.",
    price: 380,
    currency: "USD",
    category: "hightech",
    condition: "good",
    quantity: 1,
    unit: "piece",
    province: "Haut-Katanga",
    city: "Lubumbashi",
    district: "Kenya",
    country: "CD",
    images: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=70"],
    status: "active",
    createdAt: hours(5),
    sellerType: "individual",
    paymentMethods: ["mpesa", "airtel_money"],
    seller: { name: "Joel K.", rating: 4.7, memberSince: "2023-02-11" },
  },
  {
    id: "12",
    title: "Toyota Corolla 2014, climatisation",
    description: "Berline entretenue, papiers à jour, disponible pour essai à Kinshasa. Prix légèrement négociable.",
    price: 12500,
    currency: "USD",
    category: "vehicules",
    condition: "good",
    quantity: 1,
    unit: "annonce",
    province: "Kinshasa",
    city: "Kinshasa",
    district: "Limete",
    country: "CD",
    images: ["https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=70"],
    status: "active",
    createdAt: hours(14),
    sellerType: "pro",
    paymentMethods: ["cash", "airtel_money"],
    seller: { name: "Auto Fleuve", rating: 4.5, memberSince: "2021-09-09" },
  },
  {
    id: "13",
    title: "Appartement 3 pièces à Gombe",
    description: "Séjour, deux chambres, eau et groupe. Location longue durée, caution de deux mois.",
    price: 1200,
    currency: "USD",
    category: "immobilier",
    condition: "good",
    quantity: 1,
    unit: "mois",
    province: "Kinshasa",
    city: "Kinshasa",
    district: "Gombe",
    country: "CD",
    images: ["https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=70"],
    status: "active",
    createdAt: hours(20),
    sellerType: "pro",
    paymentMethods: ["cash", "airtel_money"],
    seller: { name: "Agence Ngaliema", rating: 4.4, memberSince: "2020-01-15" },
  },
  {
    id: "14",
    title: "Comptable junior, CDI à Kinshasa",
    description: "PME du commerce recrute un comptable avec 2 ans d'expérience. OHADA, Excel. Envoyez un message avec votre parcours.",
    price: 800,
    currency: "USD",
    category: "emploi",
    condition: "offer",
    quantity: 1,
    unit: "mois",
    province: "Kinshasa",
    city: "Kinshasa",
    district: "Gombe",
    country: "CD",
    images: ["https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=70"],
    status: "active",
    createdAt: hours(9),
    sellerType: "pro",
    paymentMethods: ["cash"],
    seller: { name: "Maison Kivu Trading", rating: 4.8, memberSince: "2019-05-02" },
  },
  {
    id: "15",
    title: "Plombier, dépannage le jour même",
    description: "Fuites, robinets et toilettes. Intervention à Kinshasa, pièces en supplément. Paiement après le travail.",
    price: 25,
    currency: "USD",
    category: "services",
    condition: "offer",
    quantity: 1,
    unit: "annonce",
    province: "Kinshasa",
    city: "Kinshasa",
    district: "Kintambo",
    country: "CD",
    images: ["https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=70"],
    status: "active",
    createdAt: hours(4),
    sellerType: "pro",
    paymentMethods: ["airtel_money", "mpesa", "cash"],
    seller: { name: "Serge Plomberie", rating: 4.9, memberSince: "2022-07-20" },
  },
  {
    id: "16",
    title: "Canapé 3 places, tissu gris",
    description: "Canapé de salon en très bon état. À enlever à Binza. Aide au chargement possible.",
    price: 220,
    currency: "USD",
    category: "maison",
    condition: "good",
    quantity: 1,
    unit: "piece",
    province: "Kinshasa",
    city: "Kinshasa",
    district: "Ngaliema",
    country: "CD",
    images: ["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=70"],
    status: "active",
    createdAt: hours(16),
    sellerType: "individual",
    paymentMethods: ["cash", "orange_money"],
    seller: { name: "Amina L.", rating: 5, memberSince: "2024-01-08" },
  },
  {
    id: "17",
    title: "Ballon de football taille 5",
    description: "Neuf, encore emballé. Idéal pour école ou club. Remise à Goma.",
    price: 18,
    currency: "USD",
    category: "loisirs",
    condition: "new",
    quantity: 2,
    unit: "piece",
    province: "Nord-Kivu",
    city: "Goma",
    district: "Himbi",
    country: "CD",
    images: ["https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=70"],
    status: "active",
    createdAt: hours(7),
    sellerType: "individual",
    paymentMethods: ["airtel_money", "mpesa"],
    seller: { name: "Patrick B.", rating: 4.6, memberSince: "2023-08-30" },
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
