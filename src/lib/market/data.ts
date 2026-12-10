import type { Listing } from "./types";
import { searchListings } from "./find";
import { usdValue } from "./format";

const T0 = Date.UTC(2026, 11, 9, 10, 45, 0);
const H = 3600000;
const D = 86400000;

export const PROVINCES = [
  "Kinshasa",
  "Kongo-Central",
  "Kwango",
  "Kwilu",
  "Mai-Ndombe",
  "Kasaï",
  "Kasaï-Central",
  "Kasaï-Oriental",
  "Lomami",
  "Sankuru",
  "Maniema",
  "Sud-Kivu",
  "Nord-Kivu",
  "Ituri",
  "Haut-Uele",
  "Bas-Uele",
  "Tshopo",
  "Mongala",
  "Nord-Ubangi",
  "Sud-Ubangi",
  "Équateur",
  "Tshuapa",
  "Tanganyika",
  "Haut-Lomami",
  "Lualaba",
  "Haut-Katanga",
] as const;

export const KINSHASA_AREAS = [
  "Gombe",
  "Ngaliema",
  "Limete",
  "Kintambo",
  "Bandalungwa",
  "Kalamu",
  "Lemba",
  "Ngaba",
  "Makala",
  "Mont-Ngafula",
  "Masina",
  "Ndjili",
  "Kimbanseke",
  "Maluku",
  "Kisenso",
  "Selembao",
  "Ngiri-Ngiri",
  "Barumbu",
  "Lingwala",
  "Kasa-Vubu",
  "Cité Verte",
];

export const CATEGORIES: { id: string; label: string; hint: string; checks: string[] }[] = [
  {
    id: "vehicules",
    label: "Véhicules",
    hint: "Voiture, tricycle, pièce. Carte rose en main, essai de jour, argent seulement après avoir vu.",
    checks: [
      "Carte rose et carte grise sur la table, pas une capture d’écran.",
      "Essai de jour, moteur chaud, dans un lieu passant.",
      "Aucun acompte avant d’avoir conduit.",
      "La plaque n’est pas recopiée dans l’annonce.",
    ],
  },
  {
    id: "hightech",
    label: "Téléphones & High-Tech",
    hint: "Téléphone, console, sono, photo. Le prix dit dollar ou franc, et l’autre monnaie est dessous.",
    checks: [
      "Allumez l’appareil devant le vendeur : écran, charge, son.",
      "Le prix du titre est le prix du texte. L’autre monnaie est indicative.",
      "Comptez ce qui est inclus : manette, câble, boîte, jeux.",
      "Mobile money seulement une fois le test fait.",
    ],
  },
  {
    id: "maison",
    label: "Maison & Énergie",
    hint: "Peinture, groupe, machine à coudre. L’état et la commune sont écrits, pas un kilomètre inventé.",
    checks: [
      "Un groupe « non révisé » se fait tourner devant vous avant l’argent.",
      "Peinture : teinte, contenance, prix au seau.",
      "Machine à coudre : un point d’essai avant de partir avec.",
      "La commune est écrite : Ndjili, Gombe, Limete. Pas « à 1 km ».",
    ],
  },
  {
    id: "mode",
    label: "Mode & Beauté",
    hint: "Habits, chaussures, soins. Taille écrite, photo du vrai article, essayage avant de payer.",
    checks: [
      "Taille ou pointure dans le texte, photo de l’article réel.",
      "Essayage avant de payer. Pas de colis réglé d’avance à un inconnu.",
      "Neuf ou déjà porté : c’est écrit, pas sous-entendu.",
    ],
  },
  {
    id: "loisirs",
    label: "Loisirs",
    hint: "Musique, jeux, sortie. Message au vendeur sans ouvrir un compte Facebook.",
    checks: [
      "Instrument ou enceinte : prenez-le en main, ou écoutez-le branché.",
      "Prix ferme ou à discuter, écrit avant le premier message.",
      "Rendez-vous dans un lieu passant, pas un acompte à distance.",
    ],
  },
  {
    id: "services",
    label: "Services",
    hint: "Portrait, livraison, dépannage. Le tarif de départ est dans l’annonce, pas caché dans le chat.",
    checks: [
      "Le tarif de départ est affiché. Pas de « écrivez pour le prix ».",
      "La zone est une commune ou une province, pas un rayon inventé.",
      "Vous payez le travail livré, pas une réservation à un inconnu.",
    ],
  },
  {
    id: "immobilier",
    label: "Immobilier",
    hint: "Chambre, parcelle, bureau. Visite sur place avant le moindre acompte.",
    checks: [
      "Visite du lieu avant tout acompte.",
      "Commune, durée, et ce qui est inclus : eau, courant, meubles.",
      "Les papiers se lisent sur place, pas sur une photo floue.",
      "Tekanakoin ne garde pas de caution.",
    ],
  },
  {
    id: "emploi",
    label: "Emploi",
    hint: "Offre ou recherche. Lieu et contrat d’abord. Jamais de frais pour postuler.",
    checks: [
      "Le lieu et le type de contrat sont dans l’annonce.",
      "Personne ne paie pour postuler, se former, ou réserver un poste.",
      "Pas de code PIN, pas de transfert pour « débloquer » un entretien.",
    ],
  },
  {
    id: "agricole",
    label: "Agricole",
    hint: "Manioc, maïs, cacao, bétail. Quantité, unité, province. Les 26 provinces, pas seulement Kinshasa.",
    checks: [
      "Quantité et unité : sac, kilo, tonne, tête.",
      "La province est la vraie. Le Congo n’est pas un rayon autour de Kinshasa.",
      "Voir le lot, ou un échantillon, avant de payer le chargement.",
    ],
  },
  {
    id: "autres",
    label: "Autres",
    hint: "Ce qui ne rentre nulle part. Une photo, un prix dans une seule monnaie, une commune.",
    checks: [
      "Une photo du vrai objet, un prix, une commune.",
      "Voir avant de payer. Pas d’acompte à distance.",
    ],
  },
];

export function categoryLabel(id: string): string {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export function categoryHint(id: string): string {
  return CATEGORIES.find((c) => c.id === id)?.hint ?? "";
}

export function categoryChecks(id: string): string[] {
  return CATEGORIES.find((c) => c.id === id)?.checks ?? [];
}

export const LISTINGS: Listing[] = [
  {
    id: "santa",
    title: "Hyundai Santa Cruz 2022",
    price: 45000,
    currency: "USD",
    category: "vehicules",
    condition: "Bon état",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Kinshasa",
    description:
      "Hyundai Santa Cruz 2022, beige sable, annoncée à 45 000 $. Essence, volant à gauche, 4 cylindres. Toit ouvrant, transmission 4x4, sièges en cuir noir et cinq caméras : annoncé, à vérifier sur la voiture. Kilométrage annoncé d’environ 20 000 miles. Provenance Canada annoncée. La commune n’est pas dans l’annonce : seulement Kinshasa. Deux photos ici, pas une série de treize. Papiers sur la table, essai de jour, aucun acompte avant.",
    photos: ["/ads/santa-1.jpg", "/ads/santa-2.jpg"],
    seller: { id: "s-samuel", name: "Samuel K.", kind: "particulier", phone: "+243814402187" },
    pay: ["place"],
    postedAt: T0 - 8 * 60000,
    badges: [],
    similar: ["hyundai santa cruz", "santa cruz 2022", "pickup hyundai"],
    details: [
      { label: "Année", value: "2022" },
      { label: "Carburant", value: "Essence" },
      { label: "Cylindres", value: "4" },
      { label: "Volant", value: "Gauche" },
      { label: "Transmission", value: "4x4 annoncée" },
      { label: "Toit", value: "Ouvrant annoncé" },
      { label: "Sièges", value: "Cuir noir annoncé" },
      { label: "Caméras", value: "5 annoncées" },
      { label: "Kilométrage", value: "Environ 20 000 miles, annoncé" },
      { label: "Provenance", value: "Canada, annoncée" },
      { label: "Commune", value: "Non précisée" },
    ],
  },
  {
    id: "fleuve",
    title: "Appartement à la Cité du Fleuve",
    price: 1500,
    currency: "USD",
    priceNote: "à partir de",
    category: "immobilier",
    condition: "Bon état",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Limete, Cité du Fleuve",
    description:
      "Appartement annoncé à la Cité du Fleuve, Limete. Le prix du titre est un plancher : à partir de 1 500 $.\n\nCatégorie A, telle qu’annoncée : 3 chambres, salon, cuisine équipée, 3 salles de bains, toilette visiteur, hydrophore, groupe électrogène et sécurité, parking. Budget annoncé pour ce 3+1 : 1 800 $, légèrement négociable.\n\nUne catégorie B commence par « deux chambres ». La suite n’est pas dans l’annonce : elle n’est pas inventée ici, et aucun prix n’est affiché pour elle.\n\nLes photos montrent l’immeuble, une cuisine et une chambre. Le reste se vérifie en visitant. Aucun acompte avant la visite.",
    photos: ["/ads/apt-1.jpg", "/ads/apt-2.jpg", "/ads/apt-3.jpg"],
    seller: { id: "s-nadia", name: "Nadia F.", kind: "particulier", phone: "+243829104418" },
    pay: ["place"],
    postedAt: T0 - 12 * 60000,
    badges: [],
    similar: ["appartement limete", "cité du fleuve", "appartement 3 chambres"],
    negotiable: true,
    details: [
      { label: "Commune", value: "Limete" },
      { label: "Quartier", value: "Cité du Fleuve" },
      { label: "Formule A", value: "3 chambres + salon" },
      { label: "Budget A", value: "1 800 $, annoncé" },
      { label: "Cuisine", value: "Équipée, annoncée" },
      { label: "Salles de bains", value: "3, annoncées" },
      { label: "Énergie", value: "Hydrophore et groupe, annoncés" },
      { label: "Formule B", value: "Deux chambres, suite non précisée" },
    ],
  },
  {
    id: "jaguar",
    title: "Jaguar S-Type",
    price: 5000,
    was: 7000,
    currency: "USD",
    category: "vehicules",
    condition: "Bon état",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Kinshasa",
    description:
      "Jaguar S-Type, gris-bleu. Prix affiché : 5 000 $, après un ancien affichage à 7 000 $. Boîte automatique annoncée. Essence, 4 cylindres annoncés. Climatisation et intérieur cuir annoncés. Couleur d’origine annoncée. Kilométrage faible annoncé, sans chiffre. « Parfait état » est ce que dit l’annonce : à vérifier moteur chaud, de jour.\n\nLe véhicule est annoncé avec plaque. Les caractères ne sont pas recopiés. La commune n’est pas précisée : seulement Kinshasa. Essai avant tout argent.",
    photos: ["/ads/jag-1.jpg", "/ads/jag-2.jpg"],
    seller: { id: "s-lucien", name: "Lucien M.", kind: "particulier", phone: "+243844118360" },
    pay: ["place"],
    postedAt: T0 - 18 * 60000,
    badges: [],
    similar: ["jaguar s-type", "jaguar", "berline automatique"],
    details: [
      { label: "Marque", value: "Jaguar" },
      { label: "Modèle", value: "S-Type" },
      { label: "Boîte", value: "Automatique, annoncée" },
      { label: "Carburant", value: "Essence, 4 cylindres annoncés" },
      { label: "Climatisation", value: "Annoncée" },
      { label: "Intérieur", value: "Cuir, annoncé" },
      { label: "Kilométrage", value: "Faible, annoncé, non chiffré" },
      { label: "Ancien prix", value: "7 000 $" },
      { label: "Plaque", value: "Annoncée, non recopiée" },
      { label: "Commune", value: "Non précisée" },
    ],
  },
  {
    id: "jetour",
    title: "Jetour T2",
    price: 49500,
    currency: "USD",
    category: "vehicules",
    condition: "Bon état",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Kinshasa",
    description:
      "Jetour T2, gris. Prix annoncé : 49 500 $, légèrement discutable. Année de fabrication annoncée : 2024, modifié en 2025. Couleur d’origine, climatisation, motorisation hybride et thermique : annoncé, à confirmer sur la voiture. Amortisseurs ballon annoncés. Radio Android tactile annoncée. Plusieurs caméras annoncées autour du véhicule. Faible kilométrage annoncé, sans chiffre. « Parfait état » est annoncé : à vérifier sur place.\n\nLes jantes chromées sont annoncées. Sur les photos, les roues sont foncées : à vérifier, elles ne sont pas décrites ici comme chromées.\n\nLa commune n’est pas précisée. Pas de distance inventée. Deux photos, pas sept.",
    photos: ["/ads/jetour-1.jpg", "/ads/jetour-2.jpg"],
    seller: { id: "s-ruth", name: "Ruth K.", kind: "particulier", phone: "+243895502174" },
    pay: ["place"],
    postedAt: T0 - 25 * 60000,
    badges: [],
    similar: ["jetour t2", "jetour", "suv hybride"],
    negotiable: true,
    details: [
      { label: "Année", value: "2024, modification 2025 annoncée" },
      { label: "Prix", value: "49 500 $, légèrement discutable" },
      { label: "Motorisation", value: "Hybride et thermique, annoncée" },
      { label: "Climatisation", value: "Annoncée" },
      { label: "Radio", value: "Android tactile, annoncée" },
      { label: "Caméras", value: "Plusieurs, annoncées" },
      { label: "Jantes", value: "Chromées annoncées ; foncées sur les photos" },
      { label: "Kilométrage", value: "Faible, annoncé, non chiffré" },
      { label: "Commune", value: "Non précisée" },
    ],
  },
  {
    id: "savon",
    title: "Savon noir du Nigeria",
    price: 15,
    currency: "USD",
    category: "maison",
    condition: "Neuf",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Ngaliema",
    description:
      "Savon noir du Nigeria, boules prêtes à l'emploi. Prix abordable. Retrait sur place ou livraison dans Kinshasa une fois le colis vu.",
    photos: ["/ads/savon.jpg"],
    seller: { id: "s-nadege", name: "Nadège I.", kind: "particulier", phone: "+243973301842" },
    pay: ["place", "airtel", "orange", "mpesa"],
    postedAt: T0 - 1 * H,
    badges: ["Nouveau", "Livraison"],
    similar: ["savon noir", "savon nigeria", "savon kinshasa"],
    negotiable: true,
    details: [
      { label: "État", value: "Neuf" },
      { label: "Livraison", value: "Kinshasa" },
    ],
  },
  {
    id: "jeep",
    title: "2018 Jeep Wrangler",
    price: 27500,
    currency: "USD",
    category: "vehicules",
    condition: "Bon état",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Ngaliema",
    description:
      "Jeep Wrangler 2018, gris anthracite, jantes noires, pneus tout-terrain, étoile sur les portes. À voir de jour, moteur en marche, papiers sur la table. Dernier prix annoncé : 27 500 $.",
    photos: ["/ads/jeep-1.jpg", "/ads/jeep-2.jpg", "/ads/jeep-3.jpg"],
    seller: { id: "s-christian", name: "Christian O.", kind: "particulier", phone: "+243992146705" },
    pay: ["place"],
    postedAt: T0 - 2 * D,
    badges: [],
    similar: ["jeep wrangler", "jeep 4x4", "wrangler kinshasa"],
    details: [
      { label: "Année", value: "2018" },
      { label: "Marque", value: "Jeep" },
      { label: "Modèle", value: "Wrangler" },
      { label: "Couleur", value: "Gris anthracite" },
    ],
  },
  {
    id: "lexus",
    title: "Lexus RX 300",
    price: 6800,
    currency: "USD",
    category: "vehicules",
    condition: "Bon état",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Limete",
    description:
      "Lexus RX 300, 6 cylindres. Couleur d'origine, intérieur propre, moteur et boîte annoncés impeccables. Le véhicule se déplace : le rendez-vous se fixe avec le vendeur. 6 800 $, dernier prix.",
    photos: ["/ads/lexus-1.jpg", "/ads/lexus-2.jpg"],
    seller: { id: "s-patrick", name: "Patrick L.", kind: "particulier", phone: "+243851902866" },
    pay: ["place"],
    postedAt: T0 - 13 * D,
    badges: [],
    similar: ["lexus rx", "rx 300", "lexus kinshasa"],
    details: [
      { label: "Modèle", value: "RX 300" },
      { label: "Cylindres", value: "6" },
      { label: "Couleur", value: "D'origine" },
    ],
  },
  {
    id: "ractis",
    title: "Toyota Ractis",
    price: 2800,
    currency: "USD",
    category: "vehicules",
    condition: "Bon état",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Ngaliema, des Écuries",
    description:
      "Urgent. Toyota Ractis à vendre à Ngaliema, des Écuries. Moteur ok, boîte ok, clim impeccable, intérieur très propre, jantes chromées. 2 800 $, à discuter légèrement. Voir la voiture avant toute discussion d'argent.",
    photos: ["/ads/ractis.jpg"],
    seller: { id: "s-grace", name: "Grâce N.", kind: "particulier", phone: "+243904412817" },
    pay: ["place"],
    postedAt: T0 - 3 * H,
    badges: ["Urgent", "Nouveau"],
    similar: ["toyota ractis", "ractis", "citadine kinshasa"],
    negotiable: true,
    details: [
      { label: "Marque", value: "Toyota" },
      { label: "Modèle", value: "Ractis" },
      { label: "Clim", value: "Oui" },
      { label: "Quartier", value: "Ngaliema, des Écuries" },
    ],
  },
  {
    id: "f150",
    title: "Ford F-150",
    price: null,
    currency: "USD",
    category: "vehicules",
    condition: "Bon état",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Masina",
    description:
      "Ford F-150 noir, benne, à voir sur place à Kinshasa. Prix à discuter après avoir vu le pick-up. Pas d'acompte à distance.",
    photos: ["/ads/f150.jpg"],
    seller: { id: "s-heritier", name: "Héritier K.", kind: "particulier", phone: "+243912286439" },
    pay: ["place"],
    postedAt: T0 - 5 * H,
    badges: ["Nouveau"],
    similar: ["ford f150", "ford 150", "pickup kinshasa"],
    negotiable: true,
    details: [
      { label: "Marque", value: "Ford" },
      { label: "Modèle", value: "F-150" },
      { label: "Prix", value: "À discuter sur place" },
    ],
  },
  {
    id: "baguettes",
    title: "Baguettes de batterie",
    price: 10,
    currency: "USD",
    category: "loisirs",
    condition: "Neuf",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Lemba",
    description:
      "Baguettes de batterie, bois clair et bois plus dense. Bonnes en main. 10 $ la paire selon le modèle, à voir sur la photo.",
    photos: ["/ads/baguettes.jpg"],
    seller: { id: "s-yves", name: "Yves K.", kind: "particulier", phone: "+243836701528" },
    pay: ["place", "airtel", "orange"],
    postedAt: T0 - 4 * H,
    badges: ["Nouveau"],
    similar: ["baguettes batterie", "drumsticks", "musique kinshasa"],
    details: [
      { label: "Type", value: "Baguettes" },
      { label: "État", value: "Neuf" },
    ],
  },
  {
    id: "singer",
    title: "Machine à coudre Singer Tradition",
    price: 120,
    currency: "USD",
    category: "maison",
    condition: "Neuf",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Kasa-Vubu",
    description:
      "Machine à coudre Singer Tradition, neuve. Tension, largeur, longueur, marche arrière. À essayer avant de partir avec.",
    photos: ["/ads/singer-1.jpg", "/ads/singer-2.jpg"],
    seller: { id: "s-divine", name: "Divine L.", kind: "particulier", phone: "+243981145280" },
    pay: ["place", "airtel", "orange", "mpesa"],
    postedAt: T0 - 6 * H,
    badges: ["Nouveau"],
    similar: ["machine à coudre", "singer", "singer tradition"],
    details: [
      { label: "Marque", value: "Singer" },
      { label: "Modèle", value: "Tradition" },
      { label: "État", value: "Neuf" },
    ],
  },
  {
    id: "portrait",
    title: "Portrait crayon, stylo et couleur",
    price: 15,
    currency: "USD",
    priceNote: "à partir de",
    category: "services",
    condition: "Neuf",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Cité Verte",
    description:
      "Atelier à Kinshasa, Cité Verte. Livraison dans Kinshasa et au Kongo-Central.\n\nCrayon et stylo : A4 une personne 15 $. A3 une personne 25 $, deux personnes 35 $. A2 une personne 35 $, deux personnes 50 $.\n\nCouleur sur papier : A4 une personne 20 $. A3 une personne 30 $, deux personnes 45 $. A2 une personne 40 $, deux personnes 60 $.",
    photos: ["/ads/portrait.jpg"],
    seller: { id: "s-atelier", name: "Atelier Cité Verte", kind: "professionnel", phone: "+243815520934" },
    pay: ["place", "airtel", "orange", "mpesa"],
    postedAt: T0 - 8 * H,
    badges: ["Pro", "Livraison"],
    similar: ["portrait", "dessin", "portrait kinshasa"],
    details: [
      { label: "Lieu", value: "Cité Verte" },
      { label: "Livraison", value: "Kinshasa et Kongo-Central" },
      { label: "Départ", value: "15 $ le A4 crayon" },
    ],
  },
  {
    id: "peinture",
    title: "Peinture Mag Color",
    price: 15,
    currency: "USD",
    priceNote: "le seau",
    category: "maison",
    condition: "Neuf",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Barumbu",
    description:
      "Peinture Mag Color. Latex, mastic, peinture à l'huile, vernis, malatex. Stock visible sur la photo. 15 $ le seau annoncé. Dire la teinte et la quantité avant de se déplacer.",
    photos: ["/ads/peinture.jpg"],
    seller: { id: "s-mag", name: "Dépôt Barumbu", kind: "professionnel", phone: "+243824409176" },
    pay: ["place", "airtel", "orange", "mpesa"],
    postedAt: T0 - 2 * H,
    badges: ["Pro", "Nouveau", "Livraison"],
    similar: ["peinture", "mag color", "latex kinshasa"],
    details: [
      { label: "Produits", value: "Latex, mastic, huile, vernis, malatex" },
      { label: "Prix", value: "15 $ le seau" },
    ],
  },
  {
    id: "chicha",
    title: "Chicha portable",
    price: 30,
    currency: "USD",
    category: "loisirs",
    condition: "Neuf",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Gombe",
    description:
      "Chicha portable, plusieurs couleurs, neuve. Moins encombrante qu'une chicha de salon. 30 $.",
    photos: ["/ads/chicha.jpg"],
    seller: { id: "s-amina", name: "Amina T.", kind: "particulier", phone: "+243847710263" },
    pay: ["place", "airtel", "orange"],
    postedAt: T0 - 7 * H,
    badges: ["Nouveau"],
    similar: ["chicha", "chicha portable"],
    details: [{ label: "État", value: "Neuf" }],
  },
  {
    id: "klaxon",
    title: "Klaxon 12 V",
    price: 15,
    currency: "USD",
    category: "vehicules",
    condition: "Neuf",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Kalamu",
    description:
      "Klaxon 12 V, neuf, encore en boîte. Livraison partout à Kinshasa après accord. 15 $.",
    photos: ["/ads/klaxon-1.jpg", "/ads/klaxon-2.jpg"],
    seller: { id: "s-moise", name: "Moïse P.", kind: "particulier", phone: "+243896601348" },
    pay: ["place", "airtel", "orange", "mpesa"],
    postedAt: T0 - 9 * H,
    badges: ["Livraison"],
    similar: ["klaxon", "avertisseur", "pièce auto"],
    details: [
      { label: "Tension", value: "12 V" },
      { label: "État", value: "Neuf, en boîte" },
    ],
  },
  {
    id: "enceinte",
    title: "Radio Bluetooth KSST KT-1120S",
    price: 18000,
    currency: "CDF",
    category: "hightech",
    condition: "Neuf",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Matete",
    description:
      "Enceinte Bluetooth KSST, modèle KT-1120S. Charge solaire, radio FM, USB et carte. Neuve, avec la boîte. Prix annoncé : 18 000 FC. Le dollar équivalent est affiché dessous pour éviter la confusion.",
    photos: ["/ads/enceinte.jpg"],
    seller: { id: "s-rebecca", name: "Rebecca S.", kind: "particulier", phone: "+243971128594" },
    pay: ["place", "airtel", "orange", "mpesa"],
    postedAt: T0 - 50 * 60000,
    badges: ["Nouveau"],
    similar: ["radio bluetooth", "enceinte", "ksst"],
    details: [
      { label: "Marque", value: "KSST" },
      { label: "Modèle", value: "KT-1120S" },
      { label: "Charge", value: "Solaire" },
      { label: "État", value: "Neuf" },
    ],
  },
  {
    id: "astra",
    title: "Groupe électrogène Astra Koera 3,8 kVA",
    price: 150,
    currency: "USD",
    category: "maison",
    condition: "À réviser",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Ndjili",
    description:
      "Groupe électrogène Astra Koera, 3,8 kVA, à Ndjili. Non révisé : il s'essaie sur place, moteur devant vous, avant tout argent. 150 $.",
    photos: ["/ads/gene-astra.jpg"],
    seller: { id: "s-arnaud", name: "Arnaud B.", kind: "particulier", phone: "+243993340271" },
    pay: ["place"],
    postedAt: T0 - 26 * H,
    badges: [],
    similar: ["groupe électrogène", "générateur", "astra koera", "3.8 kva"],
    details: [
      { label: "Marque", value: "Astra Koera" },
      { label: "Puissance", value: "3,8 kVA" },
      { label: "État", value: "Non révisé, à essayer" },
      { label: "Commune", value: "Ndjili" },
    ],
  },
  {
    id: "total-gene",
    title: "Groupe électrogène TOTAL",
    price: null,
    currency: "USD",
    category: "maison",
    condition: "À réviser",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Ndjili",
    description:
      "Groupe TOTAL, fil de cuivre annoncé, prises 220 V et 380 V, voltmètre. Occasion, à faire tourner devant vous. Prix à discuter après l'essai. Pas d'acompte.",
    photos: ["/ads/gene-total.jpg"],
    seller: { id: "s-chantal", name: "Chantal B.", kind: "particulier", phone: "+243852218647" },
    pay: ["place"],
    postedAt: T0 - 30 * H,
    badges: [],
    similar: ["groupe électrogène", "générateur total", "groupe cuivre"],
    negotiable: true,
    details: [
      { label: "Marque", value: "TOTAL" },
      { label: "Prises", value: "220 V et 380 V" },
      { label: "Prix", value: "À discuter après essai" },
    ],
  },
  {
    id: "camera",
    title: "Appareil photo numérique",
    price: 450000,
    currency: "CDF",
    category: "hightech",
    condition: "Neuf",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Gombe",
    description:
      "Appareil photo numérique, annoncé neuf, jamais utilisé. Zoom, écran, boutons complets. Prix : 450 000 FC. Allumez-le devant le vendeur avant de payer.",
    photos: ["/ads/cam-1.jpg", "/ads/cam-2.jpg", "/ads/cam-3.jpg", "/ads/cam-4.jpg"],
    seller: { id: "s-junior", name: "Junior E.", kind: "particulier", phone: "+243818834920" },
    pay: ["place", "airtel", "orange"],
    postedAt: T0 - 3 * D,
    badges: [],
    similar: ["appareil photo", "caméra", "photo numérique"],
    details: [
      { label: "État", value: "Neuf" },
      { label: "Prix", value: "450 000 FC" },
    ],
  },
  {
    id: "tvs",
    title: "Tricycle TVS King",
    price: 1800,
    currency: "USD",
    category: "vehicules",
    condition: "Bon état",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Lingwala",
    description:
      "TVS King. 1 800 $, légèrement discutable. Carte rose annoncée. Moteur non segmenté. À voir sur place, de jour, papiers en main.",
    photos: ["/ads/tvs-1.jpg", "/ads/tvs-2.jpg", "/ads/tvs-3.jpg"],
    seller: { id: "s-fiston", name: "Fiston N.", kind: "particulier", phone: "+243821907654" },
    pay: ["place"],
    postedAt: T0 - 20 * H,
    badges: [],
    similar: ["tvs king", "tricycle", "taxi jaune", "toktok"],
    negotiable: true,
    details: [
      { label: "Marque", value: "TVS" },
      { label: "Modèle", value: "King" },
      { label: "Carte rose", value: "Annoncée, à vérifier" },
      { label: "Moteur", value: "Non segmenté" },
    ],
  },
  {
    id: "sono",
    title: "Home cinéma colonnes",
    price: 110,
    currency: "USD",
    category: "hightech",
    condition: "Bon état",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Bandalungwa",
    description:
      "Chaîne home cinéma : colonnes, centrale et caisson. Marque annoncée Tanaka. Bon état, à brancher devant vous. 110 $.",
    photos: ["/ads/sono-1.jpg", "/ads/sono-2.jpg"],
    seller: { id: "s-ornella", name: "Ornella D.", kind: "particulier", phone: "+243849220183" },
    pay: ["place", "airtel", "orange", "mpesa"],
    postedAt: T0 - 6 * D,
    badges: [],
    similar: ["home cinéma", "enceintes", "sono", "tanaka"],
    details: [
      { label: "Type", value: "Home cinéma" },
      { label: "Marque annoncée", value: "Tanaka" },
      { label: "État", value: "Bon état" },
    ],
  },
  {
    id: "ps3",
    title: "PS3 Slim 250 Go",
    price: 120,
    currency: "USD",
    category: "hightech",
    condition: "Comme neuf",
    province: "Kinshasa",
    city: "Kinshasa",
    area: "Kintambo",
    description:
      "PS3 Slim complète, 250 Go, 6 jeux installés, une manette, câbles d'alimentation et HDMI. Occasion proche du neuf. 120 $. Allumez la console avant de payer.",
    photos: ["/ads/ps3.jpg"],
    seller: { id: "s-sarah", name: "Sarah W.", kind: "particulier", phone: "+243975540812" },
    pay: ["place", "airtel", "orange"],
    postedAt: T0 - 12 * H,
    badges: [],
    similar: ["ps3", "playstation", "ps3 slim"],
    details: [
      { label: "Plateforme", value: "PlayStation 3 Slim" },
      { label: "Stockage", value: "250 Go" },
      { label: "Inclus", value: "6 jeux, 1 manette, câbles" },
      { label: "État", value: "Comme neuf" },
    ],
  },
];

const EXAMPLE_IDS = new Set(LISTINGS.map((l) => l.id));

export function isExampleListing(id: string) {
  return EXAMPLE_IDS.has(id);
}

export type SearchFilters = {
  q: string;
  cat: string;
  prov: string;
  max: string;
  etat: string;
  qui: string;
  tri: string;
};

export function filterListings(list: Listing[], f: SearchFilters): Listing[] {
  const q = f.q.trim();
  const ranked = q ? searchListings(list, q, categoryLabel) : null;
  const rankedIds = ranked ? new Set(ranked.map((l) => l.id)) : null;
  let out = list.filter((l) => {
    if (rankedIds && !rankedIds.has(l.id)) return false;
    if (f.cat && l.category !== f.cat) return false;
    if (f.prov && l.province !== f.prov) return false;
    if (f.etat && l.condition !== f.etat) return false;
    if (f.qui && l.seller.kind !== f.qui) return false;
    if (f.max) {
      const cap = Number(f.max);
      const usd = usdValue(l);
      if (usd == null || usd > cap) return false;
    }
    return true;
  });
  if (f.tri === "prix-asc") {
    out = [...out].sort((a, b) => (usdValue(a) ?? 1e12) - (usdValue(b) ?? 1e12));
  } else if (f.tri === "prix-desc") {
    out = [...out].sort((a, b) => (usdValue(b) ?? -1) - (usdValue(a) ?? -1));
  } else if (ranked) {
    const order = new Map(ranked.map((l, i) => [l.id, i]));
    out = [...out].sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
  } else {
    out = [...out].sort((a, b) => b.postedAt - a.postedAt);
  }
  return out;
}

export const POPULAR_SEARCHES = [
  "jeep",
  "hyundai",
  "jaguar",
  "jetour",
  "appartement",
  "toyota",
  "caméra",
  "tricycle",
];
