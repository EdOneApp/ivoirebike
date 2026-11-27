# Ivoire Bike — site vitrine immersif (Next.js)

Site complet pour Ivoire Bike, vendeur de motos à Abidjan : catalogue motos homme / femme, équipements, fiches produit, catégories, atelier (réparation en magasin et à domicile), formules d'entretien, carte des points de vente et contact WhatsApp.

## Démarrer

```bash
npm install
npm run dev          # http://localhost:3000
npm run build
python3 -m http.server 8180 --directory out  # aperçu de l’export statique
```

Node 20 ou plus récent.

### Rapatrier les photos et vidéos en local (recommandé avant la mise en ligne)

Par défaut, les photos sont chargées depuis Unsplash et les vidéos depuis Pexels.
Pour tout héberger avec le site :

```bash
npm run media:download            # ~80 fichiers dans public/media/photos et public/media/videos
echo "NEXT_PUBLIC_LOCAL_MEDIA=1" > .env.local
npm run build
```

## Stack

- Next.js 15 (App Router, SSG), React 19, TypeScript, Tailwind CSS 4
- Three.js / React Three Fiber / Drei / Postprocessing : roue de moto 3D procédurale avec traînées lumineuses, sol réfléchissant et bloom (accueil) ; emblème 3D extrudé depuis le logo SVG
- GSAP + ScrollTrigger : vidéo qui s'ouvre au scroll, rail horizontal épinglé des catégories
- Lenis : défilement fluide
- Framer Motion : loader « compte-tours », transitions de page en rideau, textes révélés, cartes 3D avec reflet, curseur personnalisé, menu plein écran
- Leaflet + tuiles CARTO dark : carte des points de vente
- Zustand : sélection / devis envoyé sur WhatsApp, favoris (persistés)

## Structure

```
src/app                 pages (accueil, catalogue, catalogue/[slug], equipements, categories, services, points-de-vente, contact)
src/components/home     sections de l'accueil
src/components/three    scènes 3D
src/components/catalog  cartes produit, filtres, fiche produit, points de vente
src/lib/data.ts         TOUT le contenu : produits, prix, catégories, services, formules, magasins, avis
src/lib/media.ts        photos et vidéos
public/brand            logos SVG
public/media/gen        visuels générés (fonds, textures)
public/media/motion     animations (logo, speed lines, roue)
brand-kit/              pack de marque : logos HD (SVG + PNG 4K), vidéos/GIF motion design, visuels
```

## À valider avec Ivoire Bike

- **Catalogue** : les modèles, prix et fiches techniques sont des données de démonstration réalistes. Remplacez-les dans `src/lib/data.ts` par le stock réel et leurs vraies photos.
- **Points de vente** : le showroom principal correspond à l'adresse Google Maps fournie (5.3874, -3.9996). Les 4 autres points (Yopougon, Marcory, Abobo, Bingerville) sont des emplacements d'exemple.
- **Avis clients** et chiffres clés (2 500 motards, 98 %…) : exemples à remplacer.
- E-mail `contact@ivoirebike.ci` : à confirmer.

## Logo

Le logo a été redessiné en vectoriel à partir de l'original (même dessin, mêmes couleurs : rouge `#E10600` et noir `#0B0B0B`) :
silhouette vectorisée, traînées rouges redessinées, textes recomposés en Montserrat. Déclinaisons dans `brand-kit/logos` :
couleur, blanc (fond sombre), monochromes, icône seule, version horizontale. Chaque version existe en SVG et en PNG 4000 px.

## Crédits

Voir `CREDITS.md` : photos Unsplash et vidéos Pexels, toutes sous licence autorisant l'usage commercial sans attribution obligatoire.

## Déploiement courant

Le code fourni a été importé sur la branche `hard` du dépôt EdOneApp/ivoirebike. GitHub Pages publie cette branche sur https://ivoirebike.myoctogone.com/. La précédente version reste sur `main`.

La musique fournie `moto.mp3` est servie depuis `public/audio/moto.mp3`, en boucle au volume initial de 18 %. Lecture automatique tentée, puis reprise au premier geste utilisateur si le navigateur la bloque. Le contrôle sonore reste présent sur toutes les pages et mémorise l’arrêt volontaire.

Les cartes de l’accueil, des points de vente et du contact utilisent Leaflet / OpenStreetMap sans clé API. Un lien Google Maps reste disponible ; le fond de carte nécessite une connexion Internet.
