import type { Metadata, Viewport } from "next";
import { Montserrat, Unbounded, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Cursor from "@/components/layout/Cursor";
import Loader from "@/components/layout/Loader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import MusicDock from "@/components/layout/MusicDock";
import QuoteDrawer from "@/components/layout/QuoteDrawer";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});
const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ivoirebike.myoctogone.com"),
  title: {
    default: "Ivoire Bike — Motos, équipements & atelier à Abidjan",
    template: "%s · Ivoire Bike",
  },
  description:
    "Ivoire Bike : vente de motos neuves pour hommes et femmes (sportives, roadsters, scooters, trails, customs), équipements motards, réparation en atelier et à domicile, entretien. Abidjan, Côte d'Ivoire.",
  keywords: [
    "moto Abidjan",
    "vente moto Côte d'Ivoire",
    "scooter Abidjan",
    "casque moto",
    "réparation moto domicile",
    "entretien moto",
    "Ivoire Bike",
  ],
  openGraph: {
    type: "website",
    locale: "fr_CI",
    siteName: "Ivoire Bike",
  },
};

export const viewport: Viewport = {
  themeColor: "#070707",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MotorcycleDealer",
    name: "Ivoire Bike",
    telephone: "+2250160700000",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Abidjan",
      addressCountry: "CI",
    },
    geo: { "@type": "GeoCoordinates", latitude: 5.3874, longitude: -3.9996 },
  };
  return (
    <html
      lang="fr"
      className={`${montserrat.variable} ${unbounded.variable} ${mono.variable}`}
    >
      <body className="grain">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll />
        <Loader />
        <Cursor />
        <Navbar />
        <div className="relative z-30 bg-black px-4 py-2 text-center text-xs text-white/70">
          Concept de prospection · Catalogue, prix, avis, chiffres et
          implantations secondaires illustratifs · À confirmer avec Ivoire Bike
        </div>
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
        <MusicDock />
        <QuoteDrawer />
      </body>
    </html>
  );
}
