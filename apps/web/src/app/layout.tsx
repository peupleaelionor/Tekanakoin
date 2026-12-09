import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { BottomNav } from "@/components/layout/bottom-nav";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: "Tekanakoin — Petites annonces en RDC",
  description:
    "Tekanakoin est la plateforme d'annonces pour la RDC. Mode, téléphones, véhicules, immobilier, emploi, services et agricole. Particuliers et professionnels.",
  keywords: [
    "Tekanakoin",
    "petites annonces",
    "RDC",
    "Kinshasa",
    "emploi",
    "immobilier",
    "mobile money",
  ],
  manifest: "/manifest.json",
  applicationName: "Tekanakoin",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/apple-touch-icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A4D8C",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        <Providers>
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1 pb-20 md:pb-0">{children}</main>
            <Footer />
            <BottomNav />
          </div>
        </Providers>
      </body>
    </html>
  );
}
