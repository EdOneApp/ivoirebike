import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import BookingForm from "@/components/ui/BookingForm";
import { PLANS, SERVICES, fcfa, BRAND } from "@/lib/data";
import { photo, PH } from "@/lib/media";
import { Reveal, Eyebrow, SplitTitle } from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Atelier, réparation & entretien",
  description: "Réparation moto en atelier et à domicile à Abidjan, entretien et révisions toutes marques. Ivoire Bike.",
};

const STEPS = [
  ["Contact", "Appelez-nous ou écrivez sur WhatsApp : diagnostic à distance en quelques minutes."],
  ["Diagnostic", "Nos techniciens identifient la panne en atelier ou sur place, devis gratuit."],
  ["Intervention", "Réparation avec pièces d'origine, suivi en temps réel par WhatsApp."],
  ["Restitution", "Essai, nettoyage offert et garantie sur la main-d'œuvre."],
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Atelier & services" title="Votre moto" accent="entre de bonnes mains" image={PH.mechanic2} text="Réparation toutes marques en atelier ou à domicile, entretien planifié et dépannage rapide dans tout le Grand Abidjan." />

      {SERVICES.map((s, i) => (
        <section key={s.slug} id={s.slug} className="scroll-mt-24 border-b border-white/10 py-20 md:py-28">
          <div className={`container-ib grid items-center gap-12 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[32px]">
                <Image src={photo(s.image, 1400)} alt={s.title} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-tr from-ib-red/30 to-transparent mix-blend-multiply" />
                <span className="absolute left-6 top-6 font-display text-8xl font-black text-white/20">0{i + 1}</span>
              </div>
            </Reveal>
            <div>
              <Eyebrow>{s.kicker}</Eyebrow>
              <SplitTitle text={s.title} className="font-display text-[clamp(2.2rem,4.5vw,4.2rem)] font-black uppercase leading-[0.95]" />
              <p className="mt-6 text-lg text-white/70">{s.text}</p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {s.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3 rounded-2xl border border-white/10 p-4">
                    <Check size={18} className="shrink-0 text-ib-red" /> {pt}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <section className="relative overflow-hidden bg-ib-ink py-24">
        <div className="pointer-events-none absolute inset-0 bg-[url(/media/gen/light-trails.jpg)] bg-cover bg-center opacity-20" />
        <div className="container-ib relative">
          <Eyebrow>Comment ça marche</Eyebrow>
          <h2 className="mb-14 font-display text-4xl font-black uppercase md:text-6xl">En 4 étapes</h2>
          <div className="grid gap-6 md:grid-cols-4">
            {STEPS.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.1}>
                <div className="glass h-full rounded-[28px] p-8">
                  <p className="font-display text-6xl font-black text-ib-red">0{i + 1}</p>
                  <p className="mt-6 font-display text-xl font-bold uppercase">{t}</p>
                  <p className="mt-3 text-white/60">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="formules" className="container-ib py-24 md:py-32">
        <div className="mb-14 text-center">
          <Eyebrow className="justify-center">Formules d&apos;entretien</Eyebrow>
          <h2 className="font-display text-4xl font-black uppercase md:text-6xl">
            Des prix <span className="text-ib-red">clairs</span>
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <div className={`relative h-full overflow-hidden rounded-[32px] border p-10 ${p.featured ? "border-ib-red bg-gradient-to-b from-ib-red/20 to-transparent red-glow" : "border-white/10 bg-white/[0.02]"}`}>
                {p.featured && <span className="absolute right-6 top-6 rounded-full bg-ib-red px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">Le + choisi</span>}
                <p className="font-display text-2xl font-black uppercase">{p.name}</p>
                <p className="mt-6 font-display text-5xl font-black">{fcfa(p.price)}</p>
                <p className="text-sm text-white/50">{p.period}</p>
                <ul className="mt-8 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-white/80">
                      <Check size={16} className="text-ib-red" /> {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-10">
                  <Button href="#rdv" variant={p.featured ? "red" : "ghost"} className="w-full">
                    Choisir
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="rdv" className="scroll-mt-24 border-t border-white/10 bg-ib-ink py-24">
        <div className="container-ib grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow>Rendez-vous</Eyebrow>
            <h2 className="font-display text-4xl font-black uppercase leading-none md:text-5xl">
              Réservez votre <span className="text-ib-red">intervention</span>
            </h2>
            <p className="mt-6 text-white/60">Remplissez le formulaire, il s&apos;ouvre directement dans WhatsApp avec toutes vos informations. Réponse en moins de 15 minutes aux heures d&apos;ouverture.</p>
            <p className="mt-8 font-display text-2xl">{BRAND.phone}</p>
            <p className="text-white/50">{BRAND.hours}</p>
          </div>
          <BookingForm />
        </div>
      </section>
    </>
  );
}
