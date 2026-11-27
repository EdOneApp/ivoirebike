import { Heading } from "@/components/ui";
export const metadata = { title: "Crédits visuels & sources" };
export default function Page() {
  return (
    <>
      <Heading
        eyebrow="Les coulisses"
        title="Une direction originale."
        text="Images de création, photographies d’illustration et logo restauré à partir du fichier fourni."
      />
      <article className="reading wrap">
        <section>
          <h2>Créations originales</h2>
          <p>
            Scènes showroom et lifestyle, concepts de motos et équipements :
            images générées avec imagegen. Elles ne montrent pas des produits en
            stock, de vrais locaux, salariés ou clients d’Ivoire Bike. Le décor
            3D du showroom et le GIF routier sont des créations procédurales
            originales ; la moto au centre du showroom est une vraie
            photographie détourée.
          </p>
        </section>
        <section>
          <h2>Moto photographiée</h2>
          <p>
            La moto rouge de l’ouverture et du showroom est une photographie
            détourée Honda, publiée par PureNetwork sur{" "}
            <a href="https://purepng.com/photo/30656/transportation-cars-honda-cb300r-2019-red">
              PurePNG
            </a>
            , indiquée libre pour un usage commercial. Son utilisation illustre
            l’univers moto et ne suppose ni concession officielle Honda ni
            disponibilité de ce véhicule chez Ivoire Bike. Image conservée,
            redimensionnée en WebP, sans modification de la moto.
          </p>
        </section>
        <section>
          <h2>Photographies du catalogue</h2>
          <p>
            Motos et casques supplémentaires : photographies détourées diffusées
            par <a href="https://purepng.com/tags/motorcycle">PurePNG</a>, avec
            indication d’usage commercial libre et CC0. Les pages sources de
            chaque visuel sont conservées dans{" "}
            <a href="/data/catalogue-photo-sources.json">
              le registre des crédits
            </a>
            . Elles servent de sélection d’inspiration, sans stock, prix ni
            affiliation à une marque annoncés.
          </p>
        </section>
        <section>
          <h2>Photographies Pexels</h2>
          <p>
            Atelier :{" "}
            <a href="https://www.pexels.com/photo/serious-adult-male-mechanic-repairing-motorbike-in-garage-3855224/">
              Andrea Piacquadio, photographie 3855224
            </a>
            . Détail mécanique :{" "}
            <a href="https://www.pexels.com/photo/a-person-fixing-a-motorcycle-5794255/">
              photographie 5794255
            </a>
            . Utilisation sous{" "}
            <a href="https://www.pexels.com/license/">licence Pexels</a>, comme
            illustrations, sans affiliation ni témoignage implicite.
          </p>
        </section>
        <section>
          <h2>Logo & localisation</h2>
          <p>
            Logo fourni par le commanditaire, restauré en deux couches
            vectorielles, en conservant sa composition et ses couleurs rouge et
            noir. La carte utilise le point GPS du lien Google Maps fourni. Le
            fond de carte et ses données sont © contributeurs OpenStreetMap.
          </p>
        </section>
        <section>
          <h2>Le kit motion</h2>
          <p>
            Les originaux détourés et les créations animées se trouvent dans le
            dossier public/motion du projet, avec leur guide d’usage. Le
            catalogue, ses tarifs et ses services doivent être validés avant
            toute diffusion commerciale officielle.
          </p>
        </section>
      </article>
    </>
  );
}
