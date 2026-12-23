import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { StructuredData } from "@/components/StructuredData";
import { BAKERY, SITE_URL } from "@/data/bakery";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BAKERY.name} — Boulangerie-pâtisserie & traiteur au Faou`,
    template: `%s | ${BAKERY.name}`,
  },
  description:
    "Boulangerie-pâtisserie artisanale et traiteur au 5 Place Saint-Joseph au Faou (29590). Tradition Label Rouge, pains certifiés Bio, viennoiseries, spécialités bretonnes et formule midi.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: BAKERY.name,
    title: `${BAKERY.name} — Le Faou (Finistère)`,
    description:
      "Pains certifiés Bio, baguette de tradition Label Rouge, kouign-amann, crêpes fraîches et offre snacking midi place Saint-Joseph au Faou.",
    images: [{ url: "/images/pains-miches-bio.jpg", width: 1400, height: 1050 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-cream text-cocoa">
        <StructuredData />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}
