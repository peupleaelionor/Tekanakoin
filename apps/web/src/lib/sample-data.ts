export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  category: string;
  condition: string;
  city: string;
  district: string;
  country: string;
  images: string[];
  status: string;
  createdAt: string;
  seller?: {
    name: string;
    avatar?: string;
    rating: number;
    memberSince: string;
  };
}

export const sampleListings: Listing[] = [
  {
    id: "1",
    title: "iPhone 13 Pro Max 256GB",
    description:
      "iPhone 13 Pro Max en excellent état, 256GB, couleur graphite. Batterie à 89%. Livré avec chargeur et coque de protection. Aucune rayure sur l'écran.",
    price: 850000,
    currency: "CDF",
    category: "phones",
    condition: "like_new",
    city: "Kinshasa",
    district: "Gombe",
    country: "CD",
    images: [],
    status: "active",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    seller: {
      name: "Patrick M.",
      rating: 4.8,
      memberSince: "2023-06-15",
    },
  },
  {
    id: "2",
    title: "Toyota RAV4 2019 - Automatique",
    description:
      "Toyota RAV4 2019, boîte automatique, 45 000 km. Climatisation, caméra de recul, sièges en cuir. Dédouané, documents en règle. Première main.",
    price: 28500,
    currency: "USD",
    category: "vehicles",
    condition: "good",
    city: "Kinshasa",
    district: "Limete",
    country: "CD",
    images: [],
    status: "active",
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    seller: {
      name: "Auto Plus KIN",
      rating: 4.9,
      memberSince: "2022-01-10",
    },
  },
  {
    id: "3",
    title: "Appartement 3 chambres - Ngaliema",
    description:
      "Bel appartement de 3 chambres à coucher au quartier résidentiel de Ngaliema. Cuisine équipée, salon spacieux, 2 salles de bain, parking sécurisé. Eau et électricité 24h/24.",
    price: 750,
    currency: "USD",
    category: "real_estate",
    condition: "good",
    city: "Kinshasa",
    district: "Ngaliema",
    country: "CD",
    images: [],
    status: "active",
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    seller: {
      name: "Immobilière Horizon",
      rating: 4.7,
      memberSince: "2021-11-20",
    },
  },
  {
    id: "4",
    title: "MacBook Pro M2 14\" 512GB",
    description:
      "MacBook Pro M2 Pro, 14 pouces, 16GB RAM, 512GB SSD. Acheté en janvier 2024. Encore sous garantie Apple. Parfait pour le développement et le design.",
    price: 2200,
    currency: "EUR",
    category: "electronics",
    condition: "like_new",
    city: "Paris",
    district: "11e",
    country: "FR",
    images: [],
    status: "active",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    seller: {
      name: "Sophie L.",
      rating: 5.0,
      memberSince: "2023-03-05",
    },
  },
  {
    id: "5",
    title: "Samsung Galaxy S23 Ultra",
    description:
      "Samsung Galaxy S23 Ultra 256GB, couleur noir phantom. État impeccable avec stylet S-Pen. Inclut chargeur rapide et coque Samsung originale.",
    price: 650000,
    currency: "CDF",
    category: "phones",
    condition: "like_new",
    city: "Brazzaville",
    district: "Centre-ville",
    country: "CG",
    images: [],
    status: "active",
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    seller: {
      name: "Tech Store BZV",
      rating: 4.6,
      memberSince: "2022-08-12",
    },
  },
  {
    id: "6",
    title: "Moto TVS Star 150cc",
    description:
      "Moto TVS Star 150cc, modèle 2023. Très économique en carburant. Idéale pour les déplacements en ville. 8 000 km au compteur. Carte grise disponible.",
    price: 1200,
    currency: "USD",
    category: "vehicles",
    condition: "good",
    city: "Kinshasa",
    district: "Masina",
    country: "CD",
    images: [],
    status: "active",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    seller: {
      name: "Jean-Pierre K.",
      rating: 4.5,
      memberSince: "2023-09-01",
    },
  },
  {
    id: "7",
    title: "Salon 7 places - Cuir synthétique",
    description:
      "Ensemble salon 7 places en cuir synthétique de haute qualité. Couleur marron chocolat. Très confortable et facile à entretenir. Livraison possible dans Kinshasa.",
    price: 450,
    currency: "USD",
    category: "furniture",
    condition: "new",
    city: "Kinshasa",
    district: "Bandalungwa",
    country: "CD",
    images: [],
    status: "active",
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    seller: {
      name: "Meubles Elégance",
      rating: 4.4,
      memberSince: "2022-05-18",
    },
  },
  {
    id: "8",
    title: "Terrain 500m² - Mont-Ngafula",
    description:
      "Terrain résidentiel de 500m² situé à Mont-Ngafula, dans un quartier calme et accessible. Titre foncier disponible, prêt à bâtir. Eau et électricité à proximité.",
    price: 15000,
    currency: "USD",
    category: "real_estate",
    condition: "new",
    city: "Kinshasa",
    district: "Mont-Ngafula",
    country: "CD",
    images: [],
    status: "active",
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    seller: {
      name: "Agence Foncière Plus",
      rating: 4.3,
      memberSince: "2021-07-22",
    },
  },
];

export const categories = [
  { id: "vehicles", icon: "Car" as const, color: "bg-blue-100 text-blue-700" },
  {
    id: "real_estate",
    icon: "Home" as const,
    color: "bg-green-100 text-green-700",
  },
  {
    id: "phones",
    icon: "Smartphone" as const,
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: "electronics",
    icon: "Laptop" as const,
    color: "bg-orange-100 text-orange-700",
  },
  {
    id: "fashion",
    icon: "Shirt" as const,
    color: "bg-pink-100 text-pink-700",
  },
  {
    id: "services",
    icon: "Wrench" as const,
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    id: "furniture",
    icon: "Sofa" as const,
    color: "bg-amber-100 text-amber-700",
  },
  {
    id: "other",
    icon: "Package" as const,
    color: "bg-gray-100 text-gray-700",
  },
] as const;

export const sampleConversations = [
  {
    id: "conv-1",
    participant: { name: "Patrick M.", avatar: null },
    lastMessage: "Est-ce que le prix est négociable ?",
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    unread: 2,
    listingTitle: "iPhone 13 Pro Max 256GB",
  },
  {
    id: "conv-2",
    participant: { name: "Auto Plus KIN", avatar: null },
    lastMessage: "Oui, la voiture est toujours disponible",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    unread: 0,
    listingTitle: "Toyota RAV4 2019",
  },
  {
    id: "conv-3",
    participant: { name: "Sophie L.", avatar: null },
    lastMessage: "Je peux faire la livraison demain",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    unread: 1,
    listingTitle: "MacBook Pro M2",
  },
];

export const sampleMessages = [
  {
    id: "msg-1",
    senderId: "other",
    text: "Bonjour, je suis intéressé par votre iPhone 13 Pro Max",
    timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  },
  {
    id: "msg-2",
    senderId: "me",
    text: "Bonjour ! Oui, il est toujours disponible.",
    timestamp: new Date(Date.now() - 55 * 60 * 1000).toISOString(),
  },
  {
    id: "msg-3",
    senderId: "other",
    text: "Est-ce que le prix est négociable ?",
    timestamp: new Date(Date.now() - 50 * 60 * 1000).toISOString(),
  },
  {
    id: "msg-4",
    senderId: "me",
    text: "Le prix est fixe à 850 000 CDF, mais je peux inclure une coque supplémentaire.",
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
  },
  {
    id: "msg-5",
    senderId: "other",
    text: "D'accord, on peut se voir demain à Gombe ?",
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
  {
    id: "msg-6",
    senderId: "me",
    text: "Oui, demain à 14h devant le Grand Hôtel. Ça vous convient ?",
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
];
