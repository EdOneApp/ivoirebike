"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import MotionSystem from "./MotionSystem";
export default function Chrome({ children }: { children: React.ReactNode }) {
  const [menu, setMenu] = useState(false);
  const path = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const o = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("seen");
            o.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    els.forEach((e) => o.observe(e));
    return () => o.disconnect();
  }, [path]);
  return (
    <>
      <MotionSystem />
      <a className="skip" href="#main">
        Aller au contenu
      </a>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Ivoire Bike, accueil">
          <Image src="/images/logo-mark.svg" width={74} height={48} alt="" />
          <span>
            IVOIRE<span>BIKE</span>
          </span>
        </Link>
        <nav className={menu ? "open" : ""} aria-label="Navigation principale">
          {[
            ["/catalogue/", "Nos motos"],
            ["/equipements/", "Équipements"],
            ["/atelier/", "L’atelier"],
            ["/showroom/", "Nous trouver"],
          ].map(([href, t]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenu(false)}
              aria-current={path.startsWith(href) ? "page" : undefined}
            >
              {t}
            </Link>
          ))}
          <Link
            className="nav-contact"
            href="/contact/"
            onClick={() => setMenu(false)}
          >
            Parlons moto
          </Link>
        </nav>
        <button
          className="menu-button"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? "Fermer" : "Menu"}
        </button>
      </header>
      <div className="demo-ribbon">
        Concept de site · Catalogue illustratif ·{" "}
        <Link href="/a-propos/">Découvrir Ivoire Bike</Link>
      </div>
      <main id="main">{children}</main>
      <footer>
        <div className="footer-top wrap">
          <div>
            <Link href="/" className="footer-word">
              IVOIRE<span>BIKE.</span>
            </Link>
            <p>
              La liberté a du caractère.
              <br />
              Abidjan, Côte d’Ivoire.
            </p>
          </div>
          <div>
            <strong>Votre moto</strong>
            <Link href="/catalogue/">Le catalogue</Link>
            <Link href="/equipements/">L’équipement</Link>
            <Link href="/selection/">Ma sélection & comparaison</Link>
            <Link href="/guide/">Le carnet de route</Link>
          </div>
          <div>
            <strong>À vos côtés</strong>
            <Link href="/atelier/">Atelier & entretien</Link>
            <Link href="/services/domicile/">À domicile</Link>
            <Link href="/showroom/">Point de vente</Link>
            <Link href="/contact/">Contact</Link>
          </div>
          <div>
            <strong>Restons en contact</strong>
            <a href="tel:+2250160700000">01 60 70 00 00</a>
            <a
              href="https://wa.me/2250160700000"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            <Link href="/a-propos/">La maison Ivoire Bike</Link>
          </div>
        </div>
        <div className="footer-bottom wrap">
          <span>
            © {new Date().getFullYear()} Ivoire Bike · Proposition de site
          </span>
          <Link href="/mentions-legales/">Mentions légales</Link>
          <Link href="/confidentialite/">Confidentialité</Link>
          <Link href="/credits/">Crédits visuels</Link>
          <a href="https://guedegbe.com/">
            Design & réalisation · Daniel Guedegbe
          </a>
        </div>
      </footer>
      <a
        className="floating-wa"
        href="https://wa.me/2250160700000"
        target="_blank"
        rel="noreferrer"
        aria-label="Contacter Ivoire Bike sur WhatsApp"
      >
        <svg
          width="23"
          height="23"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        >
          <path d="M21 11.5a9 9 0 0 1-13.5 8L3 21l1.5-4.5A9 9 0 1 1 21 11.5Z" />
          <path d="M8 8c0 4 4 8 8 8l1-2-3-1-1 1-3-3 1-1-1-3Z" />
        </svg>
        <span>Parlons moto</span>
      </a>
    </>
  );
}
