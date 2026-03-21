import Link from "next/link";
import {
  Search,
  Car,
  Home,
  Smartphone,
  Laptop,
  Shirt,
  Wrench,
  Sofa,
  Package,
  Shield,
  Sparkles,
  Users,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { ListingCard } from "@/components/listings/listing-card";
import { sampleListings, categories } from "@/lib/sample-data";

const categoryIcons: Record<string, React.ReactNode> = {
  Car: <Car className="h-6 w-6" />,
  Home: <Home className="h-6 w-6" />,
  Smartphone: <Smartphone className="h-6 w-6" />,
  Laptop: <Laptop className="h-6 w-6" />,
  Shirt: <Shirt className="h-6 w-6" />,
  Wrench: <Wrench className="h-6 w-6" />,
  Sofa: <Sofa className="h-6 w-6" />,
  Package: <Package className="h-6 w-6" />,
};

const categoryLabels: Record<string, string> = {
  vehicles: "Véhicules",
  real_estate: "Immobilier",
  phones: "Téléphones",
  electronics: "Électronique",
  fashion: "Mode",
  services: "Services",
  furniture: "Meubles",
  other: "Autres",
};

const dotPattern =
  "bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')]";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900">
        <div className={`absolute inset-0 ${dotPattern} opacity-40`} />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-accent-400" />
              Marketplace #1 Afrique &amp; Europe
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Achetez et vendez{" "}
              <span className="text-accent-400">en toute confiance</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-primary-100">
              La marketplace moderne qui connecte l&apos;Afrique et l&apos;Europe.
              RD Congo, France, Congo-Brazzaville et au-delà.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/sell"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-accent-500 px-8 text-sm font-semibold text-gray-900 shadow-lg shadow-accent-500/25 transition-all hover:bg-accent-400 hover:shadow-xl hover:shadow-accent-500/30"
              >
                Commencer à vendre
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/explore"
                className="inline-flex h-12 items-center justify-center rounded-xl border-2 border-white/30 bg-white/10 px-8 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
              >
                Explorer
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Search Bar Section */}
      <section className="relative z-10 -mt-8 mx-auto max-w-3xl px-4">
        <div className="rounded-2xl border bg-white p-4 shadow-xl shadow-gray-200/50">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un produit, un service..."
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-gray-400 focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <select className="h-12 appearance-none rounded-xl border border-gray-200 bg-gray-50 pl-11 pr-8 text-sm text-gray-600 outline-none transition-colors focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20">
                <option>Toutes les villes</option>
                <option>Kinshasa</option>
                <option>Brazzaville</option>
                <option>Paris</option>
                <option>Lubumbashi</option>
              </select>
            </div>
            <button className="h-12 rounded-xl bg-primary-600 px-6 text-sm font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700 hover:shadow-xl">
              Rechercher
            </button>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Parcourir par catégorie
          </h2>
          <p className="mt-2 text-gray-500">
            Trouvez exactement ce que vous cherchez
          </p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/explore?category=${cat.id}`}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-gray-100 bg-white p-6 transition-all hover:border-primary-200 hover:shadow-md hover:-translate-y-0.5"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl ${cat.color} transition-transform group-hover:scale-110`}
              >
                {categoryIcons[cat.icon]}
              </div>
              <span className="text-sm font-medium text-gray-700">
                {categoryLabels[cat.id]}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Listings */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Annonces récentes
            </h2>
            <p className="mt-1 text-gray-500">
              Découvrez les dernières annonces
            </p>
          </div>
          <Link
            href="/explore"
            className="hidden items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700 sm:flex"
          >
            Voir tout
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sampleListings.slice(0, 8).map((listing) => (
            <ListingCard
              key={listing.id}
              id={listing.id}
              title={listing.title}
              price={listing.price}
              currency={listing.currency}
              images={listing.images}
              city={listing.city}
              district={listing.district}
              category={listing.category}
              condition={listing.condition}
              createdAt={listing.createdAt}
            />
          ))}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/explore"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
          >
            Voir toutes les annonces
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t bg-gray-50/50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Pourquoi choisir SOZANDO ?
            </h2>
            <p className="mt-2 text-gray-500">
              Une plateforme conçue pour vous
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            <FeatureCard
              icon={<Shield className="h-7 w-7" />}
              title="Paiements sécurisés"
              description="Transactions protégées avec support Mobile Money, carte bancaire et paiement à la livraison."
              color="bg-green-50 text-green-600"
            />
            <FeatureCard
              icon={<Sparkles className="h-7 w-7" />}
              title="Propulsé par l'IA"
              description="Description automatique, estimation de prix et recherche intelligente pour une expérience optimale."
              color="bg-purple-50 text-purple-600"
            />
            <FeatureCard
              icon={<Users className="h-7 w-7" />}
              title="Confiance locale"
              description="Vérification des vendeurs, avis authentiques et support client réactif dans votre langue."
              color="bg-blue-50 text-blue-600"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-600 to-primary-800 px-8 py-16 text-center shadow-2xl sm:px-16">
            <div className={`absolute inset-0 ${dotPattern} opacity-40`} />
            <div className="relative">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Rejoignez des milliers d&apos;utilisateurs
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-lg text-primary-100">
                Commencez à vendre ou trouvez des bonnes affaires dès
                aujourd&apos;hui sur SOZANDO.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/sell"
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-white px-8 text-sm font-semibold text-primary-700 shadow-lg transition-all hover:bg-gray-50"
                >
                  Créer mon compte
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}) {
  return (
    <div className="group rounded-2xl border border-gray-100 bg-white p-8 transition-all hover:shadow-md">
      <div
        className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${color}`}
      >
        {icon}
      </div>
      <h3 className="mt-5 text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-gray-500">
        {description}
      </p>
    </div>
  );
}
