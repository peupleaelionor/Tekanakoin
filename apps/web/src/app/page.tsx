"use client";

import Link from "next/link";
import {
  Search,
  Leaf,
  Wheat,
  Bean,
  Coffee,
  Apple,
  Carrot,
  Droplets,
  Sprout,
  Shield,
  Users,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { ListingCard } from "@/components/listings/listing-card";
import { categories, sampleListings } from "@/lib/sample-data";
import { useLocale } from "@/components/locale-provider";
import type { TranslationKey } from "@/i18n";

const categoryIcons: Record<string, React.ReactNode> = {
  Leaf: <Leaf className="h-6 w-6" />,
  Wheat: <Wheat className="h-6 w-6" />,
  Bean: <Bean className="h-6 w-6" />,
  Coffee: <Coffee className="h-6 w-6" />,
  Apple: <Apple className="h-6 w-6" />,
  Carrot: <Carrot className="h-6 w-6" />,
  Droplets: <Droplets className="h-6 w-6" />,
  Sprout: <Sprout className="h-6 w-6" />,
};

const cities = [
  "Kinshasa",
  "Lubumbashi",
  "Kisangani",
  "Bukavu",
  "Goma",
  "Kikwit",
  "Matadi",
];

export default function HomePage() {
  const { t } = useLocale();

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-700 via-primary-800 to-primary-950">
        <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_20%_20%,white_0.6px,transparent_0.7px)] [background-size:22px_22px]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white">
              <span className="h-2 w-2 rounded-full bg-accent-400" />
              {t("hero.badge")}
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {t("hero.title")}{" "}
              <span className="text-accent-300">{t("hero.titleAccent")}</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-primary-100 sm:text-lg">
              {t("hero.subtitle")}
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Link
                href="/sell"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-accent-500 px-6 text-sm font-semibold text-gray-900"
              >
                {t("hero.cta.sell")}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/explore"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white"
              >
                {t("hero.cta.explore")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 -mt-8 mx-auto max-w-3xl px-4">
        <form
          action="/explore"
          className="rounded-2xl border bg-white p-3 shadow-xl shadow-emerald-900/5 sm:p-4"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                name="q"
                type="search"
                placeholder={t("search.placeholder")}
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-11 pr-4 text-base outline-none placeholder:text-gray-400 focus:border-primary-500 focus:bg-white"
              />
            </div>
            <div className="relative sm:w-44">
              <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <select
                name="city"
                className="h-12 w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 pl-11 pr-8 text-sm text-gray-700 outline-none focus:border-primary-500"
              >
                <option value="">{t("search.cityAll")}</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
            <button className="h-12 rounded-xl bg-primary-700 px-6 text-sm font-semibold text-white">
              {t("search.button")}
            </button>
          </div>
        </form>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            {t("section.categories")}
          </h2>
          <p className="mt-2 text-gray-500">{t("section.categoriesHint")}</p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/explore?category=${cat.id}`}
              className="flex min-h-[7.5rem] flex-col items-center justify-center gap-2 rounded-2xl border border-gray-100 bg-white p-3 text-center hover:border-primary-200 hover:shadow-sm"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${cat.color}`}
              >
                {categoryIcons[cat.icon]}
              </div>
              <span className="text-sm font-medium text-gray-800">
                {t(`categories.${cat.id}` as TranslationKey)}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              {t("section.recent")}
            </h2>
            <p className="mt-1 text-gray-500">{t("section.recentHint")}</p>
          </div>
          <Link
            href="/explore"
            className="hidden items-center gap-1 text-sm font-medium text-primary-700 sm:flex"
          >
            {t("section.seeAll")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sampleListings.slice(0, 8).map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      <section className="border-t bg-emerald-50/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-gray-900 sm:text-3xl">
            {t("features.title")}
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <Feature
              icon={<Shield className="h-6 w-6" />}
              title={t("features.payments.title")}
              description={t("features.payments.desc")}
            />
            <Feature
              icon={<Users className="h-6 w-6" />}
              title={t("features.roles.title")}
              description={t("features.roles.desc")}
            />
            <Feature
              icon={<MapPin className="h-6 w-6" />}
              title={t("features.local.title")}
              description={t("features.local.desc")}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-primary-800 px-6 py-12 text-center sm:px-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            {t("cta.title")}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-100">
            {t("cta.subtitle")}
          </p>
          <Link
            href="/sell"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-xl bg-white px-6 text-sm font-semibold text-primary-800"
          >
            {t("cta.button")}
          </Link>
        </div>
      </section>
    </div>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-emerald-100 bg-white p-6">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-700">
        {icon}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">{description}</p>
    </div>
  );
}
