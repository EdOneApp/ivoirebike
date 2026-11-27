import Catalog from "@/components/Catalog";
import { Heading } from "@/components/ui";
export const metadata = { title: "Nos motos" };
export default function Page() {
  return (
    <>
      <Heading
        eyebrow="Le catalogue"
        title="Trouvez votre caractère."
        text="Urbaine, scooter, roadster ou aventure : explorez les concepts et préparez votre échange avec Ivoire Bike."
      />
      <Catalog />
    </>
  );
}
