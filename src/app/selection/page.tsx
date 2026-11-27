import Selection from "@/components/Selection";
import { Heading } from "@/components/ui";
export const metadata = { title: "Ma sélection & comparaison" };
export default function Page() {
  return (
    <>
      <Heading
        eyebrow="Le bon choix"
        title="Vos envies, côte à côte."
        text="Comparez jusqu’à trois produits. Votre sélection reste sur cet appareil ; elle ne constitue pas une commande."
      />
      <Selection />
    </>
  );
}
