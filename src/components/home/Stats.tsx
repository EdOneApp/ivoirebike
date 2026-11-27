import Counter from "@/components/ui/Counter";
import Marquee from "@/components/ui/Marquee";

const STATS = [
  { v: 2500, s: "+", l: "Motards équipés" },
  { v: 30, s: "+", l: "Modèles en stock" },
  { v: 5, s: "", l: "Points de vente" },
  { v: 98, s: "%", l: "Clients satisfaits" },
];

const WORDS = ["Sportives", "Scooters", "Trails", "Customs", "Casques", "Blousons", "Atelier", "Dépannage 2h", "Entretien", "Mobile Money", "Financement"];

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-ib-black py-24">
      <Marquee className="mb-20 border-y border-white/10 py-6">
        {WORDS.map((w) => (
          <span key={w} className="flex items-center gap-8 pr-8 font-display text-3xl font-bold uppercase md:text-5xl">
            {w}
            <span className="h-3 w-3 rotate-45 bg-ib-red" />
          </span>
        ))}
      </Marquee>
      <div className="container-ib grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.l} className="carbon group relative overflow-hidden p-8 md:p-12">
            <div className="absolute inset-0 bg-gradient-to-br from-ib-red/0 to-ib-red/0 transition-all duration-700 group-hover:from-ib-red/25" />
            <p className="relative font-display text-5xl font-black md:text-7xl">
              <Counter to={s.v} suffix={s.s} />
            </p>
            <p className="relative mt-3 font-mono text-[11px] uppercase tracking-[0.3em] text-white/50">{s.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
