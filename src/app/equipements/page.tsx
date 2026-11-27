import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/ui/PageHeader";
import CatalogBrowser from "@/components/catalog/CatalogBrowser";
import { video } from "@/lib/media";

export const metadata: Metadata = {
  title: "Équipements motards",
  description: "Casques homologués, blousons, gants, bottes et accessoires moto pour hommes et femmes chez Ivoire Bike.",
};

export default function GearPage() {
  return (
    <>
      <PageHeader
        eyebrow="Équipements"
        title="Équipé pour"
        accent="l'asphalte"
        text="Casques ECE 22.06, blousons ventilés, gants, bottes et accessoires sélectionnés pour le climat ivoirien."
        image="photo-1611004061243-b8cd8c3fc7ba"
        videoSrc={video("leather")}
      />
      <Suspense>
        <CatalogBrowser kind="equipement" />
      </Suspense>
    </>
  );
}
