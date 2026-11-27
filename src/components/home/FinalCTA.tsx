import { video, photo, PH } from "@/lib/media";
import { BRAND, waLink } from "@/lib/data";
import Button from "@/components/ui/Button";
import Magnetic from "@/components/ui/Magnetic";

export default function FinalCTA() {
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden">
      <video className="absolute inset-0 h-full w-full object-cover" src={video("stunts")} poster={photo(PH.night, 1600)} autoPlay muted loop playsInline preload="none" />
      <div className="absolute inset-0 bg-black/65" />
      <div className="absolute inset-0 bg-gradient-to-t from-ib-black via-transparent to-ib-black" />
      <div className="container-ib relative text-center">
        <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.4em] text-ib-red">Essai gratuit · Financement · Livraison</p>
        <h2 className="mx-auto max-w-5xl font-display text-[clamp(2.6rem,7vw,7.5rem)] font-black uppercase leading-[0.88]">
          Prêt à prendre <span className="text-ib-red">la route</span> ?
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-white/70">Réservez votre essai, demandez un devis ou passez nous voir au showroom. Nos conseillers vous répondent en quelques minutes.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Magnetic>
            <Button href={waLink("Bonjour, je souhaite réserver un essai moto.")} external>
              Réserver un essai
            </Button>
          </Magnetic>
          <Magnetic>
            <Button href={`tel:${BRAND.phoneRaw}`} external variant="white">
              {BRAND.phone}
            </Button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
