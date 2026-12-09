"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
import type { Locale } from "@/i18n";

const locales: Locale[] = ["fr", "en", "ln"];

export function Footer() {
  const { t, locale, setLocale } = useLocale();

  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-sm font-bold text-white">
                T
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">
                Tekanakoin
              </span>
            </Link>
            <p className="mt-3 text-sm text-gray-500">{t("footer.tagline")}</p>
            <div className="mt-4 flex gap-2">
              {locales.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={`min-h-9 rounded-md px-2.5 py-1 text-xs font-semibold uppercase ${
                    locale === code
                      ? "bg-primary-700 text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              {t("footer.market")}
            </h3>
            <ul className="mt-4 space-y-3">
              <FooterLink href="/explore">{t("nav.explore")}</FooterLink>
              <FooterLink href="/sell">{t("nav.sell")}</FooterLink>
              <FooterLink href="/explore?category=mode">Mode</FooterLink>
              <FooterLink href="/explore?category=hightech">Téléphones</FooterLink>
              <FooterLink href="/explore?category=immobilier">Immobilier</FooterLink>
              <FooterLink href="/explore?category=emploi">Emploi</FooterLink>
              <FooterLink href="/explore?category=agricole">Agricole</FooterLink>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">Tekanakoin</h3>
            <ul className="mt-4 space-y-3">
              <FooterLink href="/explore">{t("footer.about")}</FooterLink>
              <FooterLink href="/sell">{t("footer.help")}</FooterLink>
              <FooterLink href="/explore">{t("footer.terms")}</FooterLink>
              <FooterLink href="/explore">{t("footer.privacy")}</FooterLink>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">Paiement</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-500">
              <li>Airtel Money</li>
              <li>Orange Money</li>
              <li>M-Pesa</li>
              <li>Espèces à l'enlèvement</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t pt-8">
          <p className="text-center text-sm text-gray-400">
            © {new Date().getFullYear()} Tekanakoin. Producteurs
            congolais, acheteurs locaux et export.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link href={href} className="text-sm text-gray-500 hover:text-gray-900">
        {children}
      </Link>
    </li>
  );
}
