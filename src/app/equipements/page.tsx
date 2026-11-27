import Catalog from "@/components/Catalog";
import { Heading } from "@/components/ui";
export const metadata = { title: "Équipements" };
export default function Page() {
  return (
    <>
      <Heading
        eyebrow="L’équipement"
        title="Prêt pour la route."
        text="Casque, gants, veste et bottines : le confort et la protection font partie du voyage. Illustrations de gammes à confirmer."
      />
      <Catalog type="equipement" />
    </>
  );
}
