import { Heading } from "@/components/ui";
export const metadata = { title: "Confidentialité" };
export default function Page() {
  return (
    <>
      <Heading eyebrow="Informations" title="Confidentialité" />
      <article className="reading wrap">
        <section>
          <h2>Votre sélection reste chez vous</h2>
          <p>
            La liste de comparaison est enregistrée dans le stockage local de
            votre navigateur sous ivoirebike-selection. Elle n’est pas transmise
            à un serveur du site. Vous pouvez retirer les produits ou effacer
            les données du navigateur.
          </p>
        </section>
        <section>
          <h2>Contact WhatsApp</h2>
          <p>
            Le formulaire prépare un message contenant les informations que vous
            saisissez. Ces informations ne quittent la page vers WhatsApp
            qu’après votre action sur le bouton de contact. WhatsApp applique sa
            propre politique de confidentialité. Aucun formulaire ne constitue
            une réservation.
          </p>
        </section>
        <section>
          <h2>La carte</h2>
          <p>
            Le fond de carte est chargé depuis OpenStreetMap. Ce chargement
            transmet à ce service les informations techniques habituelles d’une
            requête web, notamment l’adresse IP. Les liens d’itinéraire ouvrent
            Google Maps.
          </p>
        </section>
        <section>
          <h2>Aucune mesure publicitaire</h2>
          <p>
            Aucun outil publicitaire, pixel de suivi ou formulaire d’inscription
            n’est intégré. L’hébergeur GitHub Pages peut traiter des journaux
            techniques selon ses propres règles.
          </p>
        </section>
      </article>
    </>
  );
}
