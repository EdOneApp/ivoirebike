import { Heading } from "@/components/ui";
export const metadata = { title: "Conditions de présentation" };
export default function Page() {
  return (
    <>
      <Heading eyebrow="Informations" title="Conditions de présentation" />
      <article className="reading wrap">
        <section>
          <h2>Demander une information</h2>
          <p>
            Les prises de contact servent à demander des précisions et un devis.
            Elles ne valent ni achat ni rendez-vous confirmé.
          </p>
        </section>
        <section>
          <h2>Véhicules et équipements</h2>
          <p>
            Le catalogue présente des exemples créatifs. Les marques, versions,
            garanties, homologations, pièces et prix des modèles réels seront à
            vérifier auprès de l’entreprise.
          </p>
        </section>
        <section>
          <h2>Atelier et domicile</h2>
          <p>
            Les zones d’intervention, frais, délais, diagnostics et réparations
            doivent faire l’objet d’une confirmation et de votre accord avant
            intervention. Aucune disponibilité immédiate n’est promise.
          </p>
        </section>
      </article>
    </>
  );
}
