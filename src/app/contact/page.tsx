import { Heading } from "@/components/ui";
import { contact } from "@/data/catalog";
import ContactForm from "@/components/ContactForm";
import Link from "next/link";
export const metadata = { title: "Parlons de votre projet" };
export default function Page() {
  return (
    <>
      <Heading eyebrow="Parlons moto" title="Une envie ? On vous écoute." />
      <section className="wrap two-col section contact-page">
        <div>
          <h2>
            Le début du trajet,
            <br />
            c’est un échange.
          </h2>
          <p>
            Choisir une moto, trouver un équipement ou préparer un passage à
            l’atelier : dites-nous ce que vous avez en tête.
          </p>
          <a className="contact-big" href={contact.tel}>
            {contact.phone}
          </a>
          <p>{contact.address}</p>
          <Link className="underlined" href="/showroom/">
            Voir le point de vente
          </Link>
          <div className="contact-note">
            <strong>Pas de paiement en ligne.</strong>
            <p>
              Cette proposition de site vous met en relation avec l’équipe.
              Modèles, prix, services et conditions sont confirmés directement
              avec Ivoire Bike.
            </p>
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
