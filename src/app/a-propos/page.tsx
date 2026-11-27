import { Heading, Picture, Button, CTA } from "@/components/ui";
export const metadata = { title: "La maison Ivoire Bike" };
export default function Page() {
  return (
    <>
      <Heading
        eyebrow="Ivoire Bike · Côte d’Ivoire"
        title="Une ville. Des envies. Votre liberté."
        text="Un univers imaginé autour d’une entreprise ivoirienne de vente de motos et de son identité rouge, noire et blanche."
      />
      <section className="wrap two-col section">
        <Picture
          name="lifestyle"
          alt="Création illustrative : une motarde et son scooter à Abidjan"
        />
        <div>
          <h2>L’esprit Ivoire Bike.</h2>
          <p>
            Rendre la découverte d’une moto aussi agréable que l’idée du premier
            trajet : c’est le fil conducteur de cette expérience.
          </p>
          <p>
            Le showroom numérique présente des concepts de gammes, des
            équipements et une proposition de services d’entretien et de
            réparation en atelier ou à domicile.
          </p>
          <p>
            Ce site est une proposition réalisée par Daniel Guedegbe dans le
            cadre d’une démarche de prospection. Les visuels générés, les noms
            de modèles et leurs repères techniques illustrent la direction
            proposée. Ils ne constituent pas l’inventaire réel de l’entreprise.
          </p>
          <Button href="/contact/">Échanger avec Ivoire Bike</Button>
        </div>
      </section>
      <CTA />
    </>
  );
}
