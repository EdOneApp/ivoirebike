import Link from "next/link";
import { services } from "@/data/catalog";
import { Heading, Picture, CTA } from "@/components/ui";
import ContactForm from "@/components/ContactForm";
export const metadata = { title: "Atelier & entretien" };
export default function Page() {
  return (
    <>
      <Heading
        eyebrow="L’atelier Ivoire Bike"
        title="Prendre soin du prochain départ."
        text="Réparation, entretien et intervention à domicile : une proposition d’accompagnement à confirmer avec l’équipe, selon le modèle et le besoin."
      />
      <div className="wide-photo wrap">
        <Picture
          name="workshop"
          alt="Mécanicien à l’atelier, photographie d’illustration"
        />
      </div>
      <section className="wrap section service-grid">
        {services.map((s) => (
          <article key={s.slug} className="service-text">
            <span className="eyebrow">{s.title}</span>
            <h2>{s.line}</h2>
            <p>{s.text}</p>
            <Link className="button" href={`/services/${s.slug}/`}>
              Découvrir
            </Link>
          </article>
        ))}
      </section>
      <section className="wrap two-col section">
        <div>
          <span className="eyebrow">Parlons de votre moto</span>
          <h2>
            Le diagnostic commence
            <br />
            par votre histoire.
          </h2>
          <p>
            Expliquez-nous le symptôme, le kilométrage et le modèle. Un
            rendez-vous et un devis devront être validés avec l’équipe avant
            intervention.
          </p>
          <div className="steps">
            <p>
              <strong>Votre demande</strong> Vous décrivez le besoin.
            </p>
            <p>
              <strong>Le retour de l’équipe</strong> Faisabilité, créneau et
              devis à convenir.
            </p>
            <p>
              <strong>Votre accord</strong> Les travaux commencent après
              validation.
            </p>
          </div>
        </div>
        <ContactForm initial="Atelier / entretien" />
      </section>
      <CTA />
    </>
  );
}
