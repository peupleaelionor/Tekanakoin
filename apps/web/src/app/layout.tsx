import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: "Mabeleshop — Marketplace agricole pour la RDC",
  description:
    "Mshop connecte les producteurs congolais, les coopératives et les acheteurs. Manioc, maïs, cacao, café, fruits et légumes. Lancé depuis la France.",
  keywords: [
    "Mabeleshop",
    "Mshop",
    "marketplace agricole",
    "RDC",
    "producteurs congolais",
    "manioc",
    "cacao",
    "café",
    "mobile money",
  ],
  manifest: "/manifest.json",
  applicationName: "Mabeleshop",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#166534",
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
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
