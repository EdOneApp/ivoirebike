import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import StoresView from "@/components/catalog/StoresView";
import { PH } from "@/lib/media";

export const metadata: Metadata = { title: "Points de vente", description: "Carte des showrooms et ateliers Ivoire Bike à Abidjan." };

export default function StoresPage() {
  return (
    <>
      <PageHeader eyebrow="Points de vente" title="Trouvez" accent="votre showroom" image={PH.crowdNight} text="Showrooms, ateliers et points de service Ivoire Bike dans le Grand Abidjan. Cliquez sur un point pour obtenir l'itinéraire." />
      <StoresView />
    </>
  );
}
