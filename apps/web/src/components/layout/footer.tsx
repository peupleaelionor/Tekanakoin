import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-sm font-bold text-white">
                S
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">
                SOZANDO
              </span>
            </Link>
            <p className="mt-3 text-sm text-gray-500">
              Fait pour l&apos;Afrique et l&apos;Europe 🌍
            </p>
            <div className="mt-4 flex gap-3">
              <LanguageButton code="FR" active />
              <LanguageButton code="EN" />
              <LanguageButton code="LN" />
            </div>
          </div>

          {/* Marketplace */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Marketplace</h3>
            <ul className="mt-4 space-y-3">
              <FooterLink href="/explore">Explorer</FooterLink>
              <FooterLink href="/sell">Vendre</FooterLink>
              <FooterLink href="/explore?category=vehicles">Véhicules</FooterLink>
              <FooterLink href="/explore?category=real_estate">
                Immobilier
              </FooterLink>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Entreprise</h3>
            <ul className="mt-4 space-y-3">
              <FooterLink href="/about">À propos</FooterLink>
              <FooterLink href="/help">Aide</FooterLink>
              <FooterLink href="/terms">Conditions</FooterLink>
              <FooterLink href="/privacy">Confidentialité</FooterLink>
            </ul>
          </div>

          {/* Social / Connect */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Nous suivre</h3>
            <ul className="mt-4 space-y-3">
              <FooterLink href="https://facebook.com">Facebook</FooterLink>
              <FooterLink href="https://twitter.com">Twitter</FooterLink>
              <FooterLink href="https://instagram.com">Instagram</FooterLink>
              <FooterLink href="https://wa.me">WhatsApp</FooterLink>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t pt-8">
          <p className="text-center text-sm text-gray-400">
            © {new Date().getFullYear()} SOZANDO. Tous droits réservés. Made
            with ❤️ for Africa &amp; Europe.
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
      <Link
        href={href}
        className="text-sm text-gray-500 transition-colors hover:text-gray-900"
      >
        {children}
      </Link>
    </li>
  );
}

function LanguageButton({
  code,
  active,
}: {
  code: string;
  active?: boolean;
}) {
  return (
    <button
      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
        active
          ? "bg-primary-600 text-white"
          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
      }`}
    >
      {code}
    </button>
  );
}
