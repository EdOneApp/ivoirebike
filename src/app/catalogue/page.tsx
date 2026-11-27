import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/ui/PageHeader";
import CatalogBrowser from "@/components/catalog/CatalogBrowser";
import { video } from "@/lib/media";

export const metadata: Metadata = {
  title: "Catalogue motos",
  description: "Sportives, roadsters, scooters, customs, trails et utilitaires : toutes les motos neuves Ivoire Bike pour hommes et femmes à Abidjan.",
};

export default function CataloguePage() {
  return (
    <>
      <PageHeader
        eyebrow="Catalogue"
        title="Trouvez votre"
        accent="machine"
        text="Plus de 30 modèles pour lui et pour elle, de 50 à 1000 cm³. Filtrez, comparez, demandez votre devis en un clic."
        image="photo-1673764845261-3b92371ce8be"
        videoSrc={video("bike")}
      />
      <Suspense>
        <CatalogBrowser kind="moto" />
      </Suspense>
    </>
  );
}
