import { Heading } from "@/components/ui";
export const metadata = { title: "Mentions légales" };
export default function Page() {
  return (
    <>
      <Heading eyebrow="Informations" title="Mentions légales" />
      <article className="reading wrap">
        <section>
          <h2>Une proposition de site</h2>
          <p>
            Ce site est un concept de présentation et de prospection pour Ivoire
            Bike, entreprise ivoirienne de vente de motos. Il est conçu par
            Daniel Guedegbe, joignable via guedegbe.com. Il ne prétend pas être
            un site officiel validé par l’entreprise.
          </p>
        </section>
        <section>
          <h2>Contact Ivoire Bike</h2>
          <p>
            Téléphone transmis : +225 01 60 70 00 00. Localisation : point GPS
            fourni à Cocody, Abidjan. Les informations légales complètes, le
            responsable de publication et les conditions commerciales devront
            être validés avec l’entreprise avant l’exploitation commerciale du
            site.
          </p>
        </section>
        <section>
          <h2>Hébergement</h2>
          <p>
            Export statique Next.js hébergé sur GitHub Pages. Le code est publié
            sur github.com/EdOneApp/ivoirebike. Aucun achat, paiement ou
            réservation ferme n’est effectué sur ce site.
          </p>
        </section>
        <section>
          <h2>Catalogue et services</h2>
          <p>
            Le catalogue est illustratif. Les noms, images et caractéristiques
            de concepts ne désignent pas des véhicules effectivement en stock.
            Les prestations de réparation, entretien et intervention à domicile
            sont proposées dans le concept et doivent être confirmées par
            l’entreprise.
          </p>
        </section>
      </article>
    </>
  );
}
