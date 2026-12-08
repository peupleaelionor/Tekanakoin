import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { BottomNav } from "@/components/layout/bottom-nav";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: "Tekanakoin — Marketplace agricole pour la RDC",
  description:
    "Tekanakoin connecte les producteurs congolais, les coopératives et les acheteurs. Manioc, maïs, cacao, café, fruits et légumes. Lancé depuis la France.",
  keywords: [
    "Tekanakoin",
    "marketplace agricole",
    "RDC",
    "producteurs congolais",
    "manioc",
    "cacao",
    "café",
    "mobile money",
  ],
  manifest: "/manifest.json",
  applicationName: "Tekanakoin",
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
            <main className="flex-1 pb-20 md:pb-0">{children}</main>
            <Footer />
            <BottomNav />
          </div>
        </Providers>
      </body>
    </html>
  );
}
