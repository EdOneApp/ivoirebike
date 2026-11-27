import { Button } from "@/components/ui";
export default function Page() {
  return (
    <section className="error-page wrap">
      <span className="eyebrow">Erreur 404</span>
      <h1>
        On a quitté
        <br />
        la bonne route.
      </h1>
      <p>
        Cette page n’existe pas. Votre prochaine envie se trouve peut-être au
        catalogue.
      </p>
      <Button href="/catalogue/">Retrouver les motos</Button>
    </section>
  );
}
