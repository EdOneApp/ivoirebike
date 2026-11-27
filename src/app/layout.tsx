import type { Metadata } from "next";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import Chrome from "@/components/Chrome";
export const metadata: Metadata = {
  metadataBase: new URL("https://ivoirebike.myoctogone.com"),
  title: {
    default: "Ivoire Bike — La liberté a du caractère",
    template: "%s | Ivoire Bike",
  },
  description:
    "Découvrez l’univers Ivoire Bike à Abidjan : motos, équipements et proposition de services atelier. Catalogue illustratif, conseils et contact WhatsApp.",
  openGraph: {
    title: "Ivoire Bike — La liberté a du caractère",
    description:
      "Motos. Équipements. Atelier. Entrez dans l’univers Ivoire Bike à Abidjan.",
    locale: "fr_CI",
    type: "website",
    images: [{ url: "/images/og-ivoirebike.webp", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <noscript>
          <style>{".liquid-loader{display:none}"}</style>
        </noscript>
        <Chrome>{children}</Chrome>
      </body>
    </html>
  );
}
