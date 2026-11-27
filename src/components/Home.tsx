import Image from "next/image";
import Link from "next/link";
import { categories, services, guides } from "@/data/catalog";
import { Picture, Button, ProductGrid, Notice, CTA } from "./ui";
import Showroom3D from "./Showroom3D";
import FitFinder from "./FitFinder";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-lines" aria-hidden="true" />
        <Picture
          name="honda-cb300r"
          alt="Photographie détourée d’une vraie moto Honda rouge — illustration, disponibilité non confirmée"
          priority
          className="hero-real-bike"
        />
        <div className="hero-shade" />
        <div className="hero-copy">
          <span className="eyebrow">Ivoire Bike · Abidjan</span>
          <h1>
            LA LIBERTÉ
            <br />A DU <em>CARACTÈRE.</em>
          </h1>
          <p>
            Votre ville. Votre rythme. Votre prochaine moto.
            <br />
            Entrez dans l’univers Ivoire Bike.
          </p>
          <div className="hero-actions">
            <Button href="/catalogue/">Trouver ma moto</Button>
            <a href="#immersion" className="hero-secondary">
              Vivre l’expérience
            </a>
          </div>
        </div>
        <div className="hero-bottom">
          <span>Motos · Équipements · Atelier</span>
          <span className="scroll-hint">
            Faites défiler <i />
          </span>
          <span>Photo Honda · illustration</span>
        </div>
      </section>
      <div className="marquee" aria-hidden="true">
        <div>
          RIDE YOUR WAY. &nbsp; IVOIRE BIKE. &nbsp; RIDE YOUR WAY. &nbsp; IVOIRE
          BIKE. &nbsp; RIDE YOUR WAY. &nbsp; IVOIRE BIKE. &nbsp;
        </div>
      </div>
      <section className="intro wrap reveal">
        <span className="eyebrow">La route vous appartient</span>
        <h2>
          Plus qu’une moto.
          <br />
          <span>Votre façon d’avancer.</span>
        </h2>
        <p>
          Du premier trajet à la prochaine escapade, trouvez votre univers. Des
          silhouettes urbaines aux machines de caractère, avec l’équipement et
          l’accompagnement qui vont avec.
        </p>
      </section>
      <div id="immersion">
        <Showroom3D />
      </div>
      <section className="wrap section">
        <div className="section-top reveal">
          <div>
            <span className="eyebrow">Trouvez votre univers</span>
            <h2>
              À chacun
              <br />
              sa ligne de départ.
            </h2>
          </div>
          <p>
            Plusieurs façons de prendre la route.
            <br />
            Et une seule règle : vous sentir bien.
          </p>
        </div>
        <div className="category-grid">
          {categories.map((c, i) => (
            <Link
              className={`category-tile category-${i}`}
              key={c.slug}
              href={`/categories/${c.slug}/`}
            >
              <span className="eyebrow">{c.name}</span>
              <h3>{c.line}</h3>
              <Picture name={c.image} alt={`Concept ${c.name}`} />
              <span className="category-discover">Explorer cet univers</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="light-section">
        <div className="wrap section">
          <div className="section-top reveal">
            <div>
              <span className="eyebrow">Le garage des envies</span>
              <h2>
                Le prochain départ
                <br />a déjà une allure.
              </h2>
            </div>
            <Button href="/catalogue/">Tout le catalogue</Button>
          </div>
          <ProductGrid />
          <Notice />
        </div>
      </section>
      <section className="lifestyle">
        <Picture
          name="lifestyle"
          alt="Motarde et scooter à Abidjan, création illustrative"
        />
        <div>
          <span className="eyebrow">À votre mesure</span>
          <h2>
            Pas une étiquette.
            <br />
            <em>Une évidence.</em>
          </h2>
          <p>
            Une moto se choisit pour votre aisance, vos envies et votre
            quotidien. Pour toutes celles et ceux qui veulent avancer autrement.
          </p>
          <Button href="/catalogue/">Découvrir mon style</Button>
        </div>
      </section>
      <section className="wrap section">
        <FitFinder />
      </section>
      <section className="equipment-section">
        <div className="wrap section equipment-layout">
          <div className="reveal">
            <span className="eyebrow">Le style rencontre la protection</span>
            <h2>
              Le trajet commence
              <br />
              par l’équipement.
            </h2>
            <p>
              Casque, gants, veste, bottines. Prenez le temps de choisir ce qui
              vous accompagne vraiment.
            </p>
            <Button href="/equipements/">S’équiper pour la route</Button>
          </div>
          <Picture
            name="equipment"
            alt="Casque, gants, veste et bottines, illustrations d’équipement"
          />
        </div>
      </section>
      <section className="wrap section">
        <div className="section-top reveal">
          <div>
            <span className="eyebrow">On prend soin de la suite</span>
            <h2>
              Le plaisir de rouler.
              <br />
              L’esprit plus tranquille.
            </h2>
          </div>
          <Button href="/atelier/">Découvrir l’atelier</Button>
        </div>
        <div className="service-grid">
          {services.map((s) => (
            <Link
              href={`/services/${s.slug}/`}
              key={s.slug}
              className="service-card"
            >
              <Picture
                name={s.image}
                alt="Photographie d’illustration d’entretien moto"
              />
              <div>
                <h3>{s.title}</h3>
                <p>{s.line}</p>
                <span>Découvrir le service</span>
              </div>
            </Link>
          ))}
        </div>
        <p className="notice">
          Proposition de services : intervention, périmètre et conditions à
          confirmer avec Ivoire Bike.
        </p>
      </section>
      <section className="route-film wrap">
        <picture>
          <source
            media="(prefers-reduced-motion: reduce)"
            srcSet="/motion/ride-still.webp"
          />
          <Image
            width={960}
            height={600}
            unoptimized
            src="/motion/ride-loop.gif"
            loading="lazy"
            alt="Animation originale d’une route et de l’identité Ivoire Bike"
          />
        </picture>
        <div>
          <span className="eyebrow">Le carnet de route</span>
          <h2>
            Bien choisir.
            <br />
            Mieux profiter.
          </h2>
          <div className="journal-links">
            {guides.map((g) => (
              <Link key={g.slug} href={`/guide/${g.slug}/`}>
                <small>{g.category}</small>
                <h3>{g.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
