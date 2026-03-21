export type Locale = "fr" | "en" | "ln";

export const translations = {
  fr: {
    "nav.explore": "Explorer",
    "nav.sell": "Vendre",
    "nav.messages": "Messages",
    "nav.notifications": "Notifications",
    "hero.title": "Achetez et vendez en toute confiance",
    "hero.subtitle": "La marketplace moderne qui connecte l'Afrique et l'Europe",
    "hero.cta.sell": "Commencer à vendre",
    "hero.cta.explore": "Explorer",
    "search.placeholder": "Rechercher un produit, un service...",
    "categories.vehicles": "Véhicules",
    "categories.real_estate": "Immobilier",
    "categories.phones": "Téléphones",
    "categories.electronics": "Électronique",
    "categories.fashion": "Mode",
    "categories.services": "Services",
    "categories.furniture": "Meubles",
    "categories.other": "Autres",
    "listing.condition.new": "Neuf",
    "listing.condition.like_new": "Comme neuf",
    "listing.condition.good": "Bon état",
    "listing.condition.fair": "État correct",
    "listing.contact_seller": "Contacter le vendeur",
    "listing.buy_now": "Acheter",
    "footer.about": "À propos",
    "footer.help": "Aide",
    "footer.terms": "Conditions",
    "footer.privacy": "Confidentialité",
    "footer.tagline": "Fait pour l'Afrique et l'Europe",
  },
  en: {
    "nav.explore": "Explore",
    "nav.sell": "Sell",
    "nav.messages": "Messages",
    "nav.notifications": "Notifications",
    "hero.title": "Buy & Sell with Confidence",
    "hero.subtitle": "The modern marketplace connecting Africa and Europe",
    "hero.cta.sell": "Start Selling",
    "hero.cta.explore": "Explore",
    "search.placeholder": "Search for a product, service...",
    "categories.vehicles": "Vehicles",
    "categories.real_estate": "Real Estate",
    "categories.phones": "Phones",
    "categories.electronics": "Electronics",
    "categories.fashion": "Fashion",
    "categories.services": "Services",
    "categories.furniture": "Furniture",
    "categories.other": "Other",
    "listing.condition.new": "New",
    "listing.condition.like_new": "Like New",
    "listing.condition.good": "Good",
    "listing.condition.fair": "Fair",
    "listing.contact_seller": "Contact Seller",
    "listing.buy_now": "Buy Now",
    "footer.about": "About",
    "footer.help": "Help",
    "footer.terms": "Terms",
    "footer.privacy": "Privacy",
    "footer.tagline": "Made for Africa & Europe",
  },
  ln: {
    "nav.explore": "Talá",
    "nav.sell": "Tékisa",
    "nav.messages": "Mamesaje",
    "nav.notifications": "Bayebisi",
    "hero.title": "Somba pe tékisa na kimia",
    "hero.subtitle": "Marketplace ya sika oyo ekangisi Afrika na Europe",
    "hero.cta.sell": "Banda kotékisa",
    "hero.cta.explore": "Talá",
    "search.placeholder": "Luká eloko, mosala...",
    "categories.vehicles": "Mituka",
    "categories.real_estate": "Bandako",
    "categories.phones": "Batelefone",
    "categories.electronics": "Biloko ya courant",
    "categories.fashion": "Bilamba",
    "categories.services": "Misala",
    "categories.furniture": "Biloko ya ndako",
    "categories.other": "Mosusu",
    "listing.condition.new": "Ya sika",
    "listing.condition.like_new": "Lokola ya sika",
    "listing.condition.good": "Malamu",
    "listing.condition.fair": "Ezali malamu",
    "listing.contact_seller": "Benga motékisi",
    "listing.buy_now": "Somba sikoyo",
    "footer.about": "Mpo na biso",
    "footer.help": "Lisalisi",
    "footer.terms": "Mibeko",
    "footer.privacy": "Bosekre",
    "footer.tagline": "Esalami mpo na Afrika na Europe",
  },
} as const;

export type TranslationKey = keyof typeof translations.fr;

export function t(key: TranslationKey, locale: Locale = "fr"): string {
  return translations[locale]?.[key] ?? translations.fr[key] ?? key;
}

export function detectLocale(): Locale {
  if (typeof window === "undefined") return "fr";
  const lang = navigator.language?.toLowerCase();
  if (lang?.startsWith("en")) return "en";
  if (lang?.startsWith("ln")) return "ln";
  return "fr";
}
