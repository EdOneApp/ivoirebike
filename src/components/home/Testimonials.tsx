import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import Marquee from "@/components/ui/Marquee";
import { Eyebrow } from "@/components/ui/Reveal";

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-ib-ink py-28">
      <div className="container-ib mb-14">
        <Eyebrow>Ils roulent avec nous</Eyebrow>
        <h2 className="font-display text-[clamp(2.2rem,4.5vw,4.5rem)] font-black uppercase leading-[0.92]">
          La parole aux <span className="text-ib-red">motards</span>
        </h2>
      </div>
      <Marquee>
        {TESTIMONIALS.map((t) => (
          <figure key={t.name} className="glass mr-6 w-[340px] shrink-0 rounded-[28px] p-8 md:w-[440px]">
            <Quote className="mb-6 text-ib-red" size={32} />
            <blockquote className="text-lg leading-relaxed text-white/85">{t.text}</blockquote>
            <figcaption className="mt-8 flex items-center justify-between">
              <div>
                <p className="font-bold">{t.name}</p>
                <p className="text-sm text-white/50">{t.role}</p>
              </div>
              <div className="flex text-ib-red">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
            </figcaption>
          </figure>
        ))}
      </Marquee>
    </section>
  );
}
