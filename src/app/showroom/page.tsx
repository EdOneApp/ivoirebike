import { Heading, Button, CTA } from "@/components/ui";
import Location from "@/components/Location";
import { contact } from "@/data/catalog";
export const metadata = { title: "Nous trouver à Abidjan" };
export default function Page() {
  return (
    <>
      <Heading
        eyebrow="On se retrouve à Abidjan"
        title="Le feeling se vit sur place."
        text="Un point de rencontre, des questions et votre prochain projet. Contactez Ivoire Bike pour préparer votre visite."
      />
      <section className="wrap location-layout section">
        <Location />
        <div className="location-card">
          <span className="eyebrow">Le point de vente</span>
          <h2>
            Ivoire Bike
            <br />
            Cocody, Abidjan.
          </h2>
          <p>
            Repère GPS transmis par l’entreprise. L’emplacement détaillé et les
            horaires sont à confirmer par téléphone.
          </p>
          <a className="phone-link" href={contact.tel}>
            {contact.phone}
          </a>
          <Button href={contact.maps}>Ouvrir l’itinéraire</Button>
          <a className="underlined" href={contact.wa}>
            Préparer ma visite sur WhatsApp
          </a>
        </div>
      </section>
      <CTA />
    </>
  );
}
