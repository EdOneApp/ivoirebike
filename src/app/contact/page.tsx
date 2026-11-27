import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import ContactMap from "@/components/ui/ContactMap";
import BookingForm from "@/components/ui/BookingForm";
import { BRAND, waLink } from "@/lib/data";
import { PH } from "@/lib/media";
import { Eyebrow } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact & essais",
  description:
    "Contactez Ivoire Bike : devis, essais, atelier. +225 01 60 70 00 00.",
};

const CARDS = [
  {
    Icon: Phone,
    t: "Téléphone",
    v: BRAND.phone,
    href: `tel:${BRAND.phoneRaw}`,
  },
  {
    Icon: MessageCircle,
    t: "WhatsApp",
    v: "Réponse en 15 min",
    href: waLink("Bonjour Ivoire Bike !"),
  },
  { Icon: MapPin, t: "Showroom", v: BRAND.city, href: BRAND.mapsUrl },
  { Icon: Mail, t: "E-mail", v: BRAND.email, href: `mailto:${BRAND.email}` },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Parlons"
        accent="moto"
        image={PH.helmetWipe}
        text="Un projet d'achat, un essai, une panne ? Notre équipe vous répond rapidement."
      />
      <section className="container-ib py-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map(({ Icon, t, v, href }) => (
            <a
              key={t}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group rounded-[28px] border border-white/10 p-8 transition hover:border-ib-red hover:bg-ib-red/10"
            >
              <Icon
                className="mb-6 text-ib-red transition-transform duration-500 group-hover:scale-125"
                size={28}
              />
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/40">
                {t}
              </p>
              <p className="mt-2 font-display text-lg font-bold">{v}</p>
            </a>
          ))}
        </div>
        <div className="mt-20 grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow>Écrivez-nous</Eyebrow>
            <h2 className="font-display text-4xl font-black uppercase leading-none md:text-5xl">
              Essai, devis <span className="text-ib-red">ou atelier</span>
            </h2>
            <p className="mt-6 text-white/60">
              Le formulaire ouvre WhatsApp avec votre message prêt à envoyer.
            </p>
            <p className="mt-8 flex items-center gap-3 text-white/70">
              <Clock size={18} className="text-ib-red" /> {BRAND.hours}
            </p>
          </div>
          <BookingForm
            defaultService="Achat / devis"
            title="Demande de contact"
          />
        </div>
      </section>
      <section className="h-[60vh] w-full">
        <ContactMap />
      </section>
    </>
  );
}
