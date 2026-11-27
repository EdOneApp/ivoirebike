import { PH } from "./media";

export const BRAND = {
  name: "Ivoire Bike",
  phone: "+225 01 60 70 00 00",
  phoneRaw: "+2250160700000",
  whatsapp: "2250160700000",
  email: "contact@ivoirebike.ci",
  city: "Abidjan, Côte d'Ivoire",
  mapsUrl: "https://maps.app.goo.gl/nxFUA8DtPSMVchdy8",
  hq: { lat: 5.3874, lng: -3.9996, plusCode: "92P2+X5 Abidjan" },
  hours: "Lun – Sam · 8h00 – 19h00",
};

export function waLink(message: string) {
  return `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function fcfa(n: number) {
  return new Intl.NumberFormat("fr-FR").format(n).replace(/ /g, " ") + " FCFA";
}

/* ---------------------------------- Catégories ---------------------------------- */

export type Kind = "moto" | "equipement";
export type Gender = "homme" | "femme" | "mixte";

export interface Category {
  slug: string;
  name: string;
  kind: Kind;
  tagline: string;
  description: string;
  image: string;
}

export const CATEGORIES: Category[] = [
  {
    slug: "sportives",
    name: "Sportives",
    kind: "moto",
    tagline: "Adrénaline pure",
    description: "Carénages aérodynamiques, moteurs rageurs et partie-cycle affûtée pour les amoureux de vitesse.",
    image: "photo-1568772585407-9361f9bf3a87",
  },
  {
    slug: "roadsters",
    name: "Roadsters",
    kind: "moto",
    tagline: "Nerveuses en ville",
    description: "Des motos sans carénage, agiles et expressives, taillées pour Abidjan et ses alentours.",
    image: "photo-1591637333184-19aa84b3e01f",
  },
  {
    slug: "scooters",
    name: "Scooters",
    kind: "moto",
    tagline: "Liberté urbaine",
    description: "Économiques, faciles à prendre en main et parfaits pour le quotidien, du Plateau à Cocody.",
    image: "photo-1554223789-df81106a45ed",
  },
  {
    slug: "customs",
    name: "Customs & Cruisers",
    kind: "moto",
    tagline: "Style & caractère",
    description: "Position décontractée, couple généreux et allure inimitable pour rouler avec élégance.",
    image: "photo-1558981806-ec527fa84c39",
  },
  {
    slug: "trail",
    name: "Trail & Tout-terrain",
    kind: "moto",
    tagline: "Sans limites",
    description: "Pistes latéritiques, routes de l'intérieur ou week-end à Assinie : partout où la route s'arrête.",
    image: "photo-1542550546-88afdd84b64f",
  },
  {
    slug: "utilitaires",
    name: "Ville & Utilitaires",
    kind: "moto",
    tagline: "Robustes & rentables",
    description: "Motos 125 cc fiables et sobres, idéales pour les livreurs, les pros et les trajets quotidiens.",
    image: "photo-1558981403-c5f9899a28bc",
  },
  {
    slug: "casques",
    name: "Casques",
    kind: "equipement",
    tagline: "Protection certifiée",
    description: "Intégraux, modulables et jets homologués ECE 22.06.",
    image: "photo-1494030575520-dd03dd6aeb04",
  },
  {
    slug: "blousons",
    name: "Blousons & Vestes",
    kind: "equipement",
    tagline: "Respirants & renforcés",
    description: "Cuir, textile ventilé et protections CE pour le climat ivoirien.",
    image: "photo-1611004061243-b8cd8c3fc7ba",
  },
  {
    slug: "gants",
    name: "Gants",
    kind: "equipement",
    tagline: "Grip & confort",
    description: "Gants été, racing et tout-temps avec coques de protection.",
    image: "photo-1545284662-c3dda8bd045d",
  },
  {
    slug: "bottes",
    name: "Bottes & Chaussures",
    kind: "equipement",
    tagline: "Stabilité totale",
    description: "Bottes racing, urbaines et baskets moto renforcées.",
    image: "photo-1605669226801-86285dacf048",
  },
  {
    slug: "accessoires",
    name: "Accessoires",
    kind: "equipement",
    tagline: "L'essentiel du motard",
    description: "Antivols, intercoms, supports smartphone, bagagerie et entretien.",
    image: "photo-1558899412-db4a281fa0ed",
  },
];

/* ----------------------------------- Produits ----------------------------------- */

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  kind: Kind;
  category: string;
  gender: Gender;
  price: number;
  oldPrice?: number;
  badge?: "Nouveau" | "Best-seller" | "Promo" | "Exclusif";
  short: string;
  description: string;
  images: string[];
  colors: { name: string; hex: string }[];
  specs: Spec[];
  highlights: string[];
  cc?: number;
  stock: number;
  rating: number;
}

const moto = (
  p: Omit<Product, "kind" | "specs" | "highlights"> & {
    cc: number;
    hp: number;
    torque: string;
    weight: number;
    tank: number;
    top: number;
    conso: string;
    gearbox: string;
    seat: number;
    abs: boolean;
    highlights: string[];
  },
): Product => ({
  ...p,
  kind: "moto",
  specs: [
    { label: "Cylindrée", value: `${p.cc} cm³` },
    { label: "Puissance", value: `${p.hp} ch` },
    { label: "Couple", value: p.torque },
    { label: "Vitesse max", value: `${p.top} km/h` },
    { label: "Poids", value: `${p.weight} kg` },
    { label: "Réservoir", value: `${p.tank} L` },
    { label: "Consommation", value: p.conso },
    { label: "Transmission", value: p.gearbox },
    { label: "Hauteur de selle", value: `${p.seat} mm` },
    { label: "Freinage", value: p.abs ? "Disques + ABS double canal" : "Disque avant / tambour arrière" },
  ],
});

const gear = (p: Omit<Product, "kind">): Product => ({ ...p, kind: "equipement" });

export const PRODUCTS: Product[] = [
  // ------------------------------ Sportives
  moto({
    slug: "furia-600-rr",
    name: "Furia 600 RR",
    category: "sportives",
    gender: "homme",
    price: 8_900_000,
    badge: "Exclusif",
    short: "La supersport qui fait tourner les têtes.",
    description:
      "Quatre cylindres hurlants, électronique de course et un châssis taillé pour la piste : la Furia 600 RR est la machine la plus radicale de notre showroom. Livrée avec contrôle de traction, quickshifter et modes de conduite.",
    images: ["photo-1568772585407-9361f9bf3a87", "photo-1568772585432-0bcd9add44f5", "photo-1785615170406-fba3182ee783"],
    colors: [
      { name: "Rouge Ivoire", hex: "#E10600" },
      { name: "Noir Carbone", hex: "#111111" },
    ],
    cc: 599,
    hp: 121,
    torque: "66 Nm",
    weight: 189,
    tank: 17,
    top: 260,
    conso: "6,2 L/100 km",
    gearbox: "6 rapports + quickshifter",
    seat: 835,
    abs: true,
    stock: 3,
    rating: 4.9,
    highlights: ["Quickshifter bidirectionnel", "Contrôle de traction 3 modes", "Tableau de bord TFT couleur", "Échappement sport homologué"],
  }),
  moto({
    slug: "strada-300-r",
    name: "Strada 300 R",
    category: "sportives",
    gender: "mixte",
    price: 3_650_000,
    badge: "Best-seller",
    short: "La sportive accessible au quotidien.",
    description:
      "Le look d'une grande, la facilité d'une petite. La Strada 300 R est la porte d'entrée idéale dans l'univers sportif : légère, sobre et ultra-maniable dans la circulation abidjanaise.",
    images: ["photo-1615812595024-43ac7a9c0586", "photo-1769537754949-65dcaa720995", "photo-1773940792916-064b65e9e58e"],
    colors: [
      { name: "Rouge / Noir", hex: "#C4120C" },
      { name: "Blanc Racing", hex: "#F2F2F2" },
    ],
    cc: 292,
    hp: 39,
    torque: "27 Nm",
    weight: 164,
    tank: 14,
    top: 175,
    conso: "3,6 L/100 km",
    gearbox: "6 rapports",
    seat: 780,
    abs: true,
    stock: 12,
    rating: 4.8,
    highlights: ["Idéale permis A2", "ABS double canal", "Éclairage full LED", "Garantie 2 ans"],
  }),
  moto({
    slug: "volta-400-s",
    name: "Volta 400 S",
    category: "sportives",
    gender: "homme",
    price: 4_950_000,
    oldPrice: 5_400_000,
    badge: "Promo",
    short: "Bicylindre vif, look orange explosif.",
    description:
      "La Volta 400 S combine un bicylindre plein de caractère et une position de conduite polyvalente. Sa robe orange et noire ne passe jamais inaperçue.",
    images: ["photo-1609630875171-b1321377ee65", "photo-1773940792920-b34756b12410"],
    colors: [
      { name: "Orange Volta", hex: "#F26A1B" },
      { name: "Noir Mat", hex: "#1A1A1A" },
    ],
    cc: 399,
    hp: 48,
    torque: "38 Nm",
    weight: 168,
    tank: 14,
    top: 190,
    conso: "4,1 L/100 km",
    gearbox: "6 rapports, embrayage anti-dribble",
    seat: 795,
    abs: true,
    stock: 5,
    rating: 4.7,
    highlights: ["Embrayage assisté", "Fourche inversée 41 mm", "Connectivité smartphone", "Pneus sport radiaux"],
  }),
  moto({
    slug: "azur-1000-r",
    name: "Azur 1000 R",
    category: "sportives",
    gender: "homme",
    price: 14_500_000,
    badge: "Exclusif",
    short: "L'hypersport ultime, sur commande.",
    description:
      "Inspirée des circuits MotoGP, l'Azur 1000 R est la référence absolue. Aérodynamique active, électronique IMU 6 axes et performances vertigineuses. Disponible sur commande avec livraison sous 30 jours.",
    images: ["photo-1588627541420-fce3f661b779", "photo-1769539228472-2fc9eea190e8"],
    colors: [{ name: "Bleu Racing", hex: "#1C3FAA" }],
    cc: 998,
    hp: 200,
    torque: "113 Nm",
    weight: 201,
    tank: 17,
    top: 299,
    conso: "7,4 L/100 km",
    gearbox: "6 rapports + quickshifter",
    seat: 855,
    abs: true,
    stock: 1,
    rating: 5,
    highlights: ["Centrale inertielle 6 axes", "Launch control", "Ailerons aérodynamiques", "Suspensions semi-actives"],
  }),
  // ------------------------------ Roadsters
  moto({
    slug: "street-650-n",
    name: "Street 650 N",
    category: "roadsters",
    gender: "mixte",
    price: 5_750_000,
    badge: "Nouveau",
    short: "Le roadster bicylindre qui fait l'unanimité.",
    description:
      "Couple disponible dès les bas régimes, ergonomie naturelle et design néo-rétro : la Street 650 N est le roadster polyvalent par excellence, à l'aise en ville comme sur la côtière.",
    images: ["photo-1591637333184-19aa84b3e01f", "photo-1588756681780-9d5859fc2ca0"],
    colors: [
      { name: "Argent / Noir", hex: "#9CA3AF" },
      { name: "Noir Intégral", hex: "#0B0B0B" },
    ],
    cc: 649,
    hp: 68,
    torque: "64 Nm",
    weight: 187,
    tank: 15,
    top: 200,
    conso: "4,5 L/100 km",
    gearbox: "6 rapports",
    seat: 790,
    abs: true,
    stock: 6,
    rating: 4.8,
    highlights: ["Selle abaissée disponible", "Écran TFT Bluetooth", "Bridable A2", "Révision tous les 12 000 km"],
  }),
  moto({
    slug: "savane-390",
    name: "Savane 390",
    category: "roadsters",
    gender: "homme",
    price: 3_900_000,
    badge: "Best-seller",
    short: "Monocylindre explosif, agilité de félin.",
    description:
      "Légère, ultra-vive et bourrée de technologie, la Savane 390 est la reine des embouteillages et des virolos. Le meilleur rapport plaisir/prix de notre gamme.",
    images: ["photo-1558981403-c5f9899a28bc", "photo-1558981033-0f0309284409"],
    colors: [
      { name: "Noir / Orange", hex: "#E86A10" },
      { name: "Blanc / Noir", hex: "#EDEDED" },
    ],
    cc: 373,
    hp: 44,
    torque: "37 Nm",
    weight: 149,
    tank: 13,
    top: 170,
    conso: "3,4 L/100 km",
    gearbox: "6 rapports, quickshifter en option",
    seat: 800,
    abs: true,
    stock: 9,
    rating: 4.7,
    highlights: ["Seulement 149 kg", "Mode ABS Supermoto", "Phare LED signature", "Kit déco personnalisable"],
  }),
  moto({
    slug: "noir-500",
    name: "Noir 500",
    category: "roadsters",
    gender: "mixte",
    price: 4_400_000,
    short: "Élégance sombre, maniabilité redoutable.",
    description:
      "Finitions premium, ligne tendue et moteur bicylindre doux : la Noir 500 est le roadster des citadins exigeants.",
    images: ["photo-1558981033-0f0309284409", "photo-1770484010007-0e79924fd28f"],
    colors: [{ name: "Noir Brillant", hex: "#050505" }],
    cc: 471,
    hp: 47,
    torque: "43 Nm",
    weight: 190,
    tank: 17,
    top: 185,
    conso: "3,9 L/100 km",
    gearbox: "6 rapports",
    seat: 785,
    abs: true,
    stock: 4,
    rating: 4.6,
    highlights: ["Selle confort deux places", "Feux full LED", "Prise USB-C", "Béquille centrale"],
  }),
  // ------------------------------ Customs
  moto({
    slug: "lagune-900-cruiser",
    name: "Lagune 900 Cruiser",
    category: "customs",
    gender: "homme",
    price: 9_800_000,
    badge: "Exclusif",
    short: "Le grand cruiser pour avaler les kilomètres.",
    description:
      "Moteur V-twin au couple de locomotive, position relax et finitions chromées. La Lagune 900 est faite pour les longues balades de la côtière jusqu'à Grand-Bassam.",
    images: ["photo-1558981806-ec527fa84c39", "photo-1581858544302-c40e2254ff87"],
    colors: [
      { name: "Noir Chrome", hex: "#151515" },
      { name: "Bordeaux", hex: "#5B0A10" },
    ],
    cc: 903,
    hp: 61,
    torque: "80 Nm",
    weight: 251,
    tank: 20,
    top: 180,
    conso: "5,0 L/100 km",
    gearbox: "5 rapports, transmission par courroie",
    seat: 690,
    abs: true,
    stock: 2,
    rating: 4.9,
    highlights: ["Selle à 690 mm", "Régulateur de vitesse", "Transmission courroie", "Sacoches cuir en option"],
  }),
  moto({
    slug: "boulevard-750",
    name: "Boulevard 750",
    category: "customs",
    gender: "mixte",
    price: 6_900_000,
    short: "Custom bobber au style brut.",
    description:
      "Lignes basses, garde-boues raccourcis et grosse roue avant : le Boulevard 750 est un bobber à forte personnalité, aussi facile qu'impressionnant.",
    images: ["photo-1559289431-9f12ee08f8b6", "photo-1558981000-f294a6ed32b2"],
    colors: [{ name: "Gris Graphite", hex: "#3A3A3A" }],
    cc: 749,
    hp: 54,
    torque: "65 Nm",
    weight: 229,
    tank: 13,
    top: 170,
    conso: "4,6 L/100 km",
    gearbox: "6 rapports",
    seat: 705,
    abs: true,
    stock: 3,
    rating: 4.7,
    highlights: ["Style bobber authentique", "Pneus ballon", "Éclairage LED vintage", "Personnalisation atelier"],
  }),
  moto({
    slug: "cafe-400-classic",
    name: "Café 400 Classic",
    category: "customs",
    gender: "mixte",
    price: 4_250_000,
    badge: "Nouveau",
    short: "L'âme d'un café racer, la fiabilité moderne.",
    description:
      "Réservoir galbé, guidon bracelet et selle monoplace : la Café 400 Classic ressuscite l'esprit des années 60 avec une mécanique moderne à injection.",
    images: ["photo-1578552135865-25123ccd1fd4", "photo-1795767554187-7b632b932ea8"],
    colors: [
      { name: "Vert Anglais", hex: "#1F4D3A" },
      { name: "Crème", hex: "#E9E1CF" },
    ],
    cc: 397,
    hp: 40,
    torque: "37 Nm",
    weight: 170,
    tank: 12,
    top: 160,
    conso: "3,5 L/100 km",
    gearbox: "5 rapports",
    seat: 805,
    abs: true,
    stock: 7,
    rating: 4.8,
    highlights: ["Rétroviseurs bout de guidon", "Selle cuir surpiquée", "Jantes à rayons", "Look néo-vintage"],
  }),
  moto({
    slug: "lady-cafe-250",
    name: "Lady Café 250",
    category: "customs",
    gender: "femme",
    price: 2_950_000,
    badge: "Nouveau",
    short: "Pensée pour elle : basse, légère, élégante.",
    description:
      "Selle abaissée à 720 mm, guidon rapproché et embrayage souple : la Lady Café 250 est conçue pour les motardes qui veulent du style sans compromis sur le confort.",
    images: ["photo-1587999425512-baed8cbc852d", "photo-1761747439833-9ab9e385dfc5"],
    colors: [
      { name: "Noir Satin", hex: "#121212" },
      { name: "Rose Poudré", hex: "#D9A1A0" },
    ],
    cc: 249,
    hp: 26,
    torque: "22 Nm",
    weight: 148,
    tank: 12,
    top: 140,
    conso: "2,9 L/100 km",
    gearbox: "5 rapports, embrayage assisté",
    seat: 720,
    abs: true,
    stock: 8,
    rating: 4.9,
    highlights: ["Selle à 720 mm", "Levier d'embrayage réglable", "Poids plume", "Formation prise en main offerte"],
  }),
  // ------------------------------ Femme / sport
  moto({
    slug: "grace-300",
    name: "Grace 300",
    category: "sportives",
    gender: "femme",
    price: 3_450_000,
    badge: "Best-seller",
    short: "La sportive qui s'adapte à vous.",
    description:
      "Ergonomie ajustable, poids contenu et selle basse : la Grace 300 offre les sensations d'une sportive avec une prise en main rassurante.",
    images: ["photo-1559913516-d47b38fab290", "photo-1559172640-943ecd40846b"],
    colors: [
      { name: "Noir / Rouge", hex: "#1A1A1A" },
      { name: "Blanc Nacré", hex: "#F5F5F5" },
    ],
    cc: 296,
    hp: 38,
    torque: "26 Nm",
    weight: 160,
    tank: 14,
    top: 170,
    conso: "3,5 L/100 km",
    gearbox: "6 rapports",
    seat: 750,
    abs: true,
    stock: 6,
    rating: 4.8,
    highlights: ["Kit de rabaissement inclus", "Leviers réglables", "ABS de série", "Coaching 2h offert"],
  }),
  // ------------------------------ Scooters
  moto({
    slug: "citadine-125",
    name: "Citadine 125",
    category: "scooters",
    gender: "mixte",
    price: 1_250_000,
    badge: "Best-seller",
    short: "Le scooter malin pour la ville.",
    description:
      "Sobre, fiable et pratique : coffre sous la selle pour un casque intégral, prise USB et démarrage instantané. Le compagnon idéal pour le quotidien.",
    images: ["photo-1554223789-df81106a45ed", "photo-1648204834832-78e68052c04f"],
    colors: [
      { name: "Orange / Noir", hex: "#E8731A" },
      { name: "Gris Ciment", hex: "#8A8A8A" },
    ],
    cc: 125,
    hp: 11,
    torque: "10 Nm",
    weight: 118,
    tank: 7,
    top: 100,
    conso: "2,2 L/100 km",
    gearbox: "Automatique CVT",
    seat: 765,
    abs: false,
    stock: 25,
    rating: 4.6,
    highlights: ["Coffre 30 L", "2,2 L / 100 km", "Prise USB", "Entretien à bas coût"],
  }),
  moto({
    slug: "bella-150",
    name: "Bella 150",
    category: "scooters",
    gender: "femme",
    price: 2_100_000,
    badge: "Nouveau",
    short: "Le chic italien sur deux roues.",
    description:
      "Carrosserie acier, lignes rétro et finitions soignées : la Bella 150 est le scooter de style par excellence, aussi élégant à l'arrêt qu'en mouvement.",
    images: ["photo-1519750292352-c9fc17322ed7", "photo-1683192001282-b724448ce200"],
    colors: [
      { name: "Rouge Passion", hex: "#C1121F" },
      { name: "Vert Menthe", hex: "#9ED9C3" },
      { name: "Crème", hex: "#EFE6D2" },
    ],
    cc: 150,
    hp: 13,
    torque: "12 Nm",
    weight: 130,
    tank: 8,
    top: 110,
    conso: "2,6 L/100 km",
    gearbox: "Automatique CVT",
    seat: 770,
    abs: true,
    stock: 10,
    rating: 4.9,
    highlights: ["Carrosserie acier", "ABS de série", "Éclairage LED", "Personnalisation couleur"],
  }),
  moto({
    slug: "azur-125",
    name: "Azur 125",
    category: "scooters",
    gender: "mixte",
    price: 1_150_000,
    short: "Le petit scooter qui va partout.",
    description: "Compact, léger et économique, l'Azur 125 se faufile partout. Parfait pour les étudiants et les trajets courts.",
    images: ["photo-1503434396599-58ba8a18d932", "photo-1623079478319-945f25f0a97b"],
    colors: [
      { name: "Bleu Lagune", hex: "#2A6FB0" },
      { name: "Blanc", hex: "#F3F3F3" },
    ],
    cc: 125,
    hp: 9,
    torque: "9 Nm",
    weight: 104,
    tank: 6,
    top: 90,
    conso: "2,0 L/100 km",
    gearbox: "Automatique CVT",
    seat: 740,
    abs: false,
    stock: 18,
    rating: 4.5,
    highlights: ["Seulement 104 kg", "Selle basse", "Plancher plat", "Prix mini"],
  }),
  moto({
    slug: "soleil-50",
    name: "Soleil 50",
    category: "scooters",
    gender: "femme",
    price: 790_000,
    oldPrice: 890_000,
    badge: "Promo",
    short: "Pétillant, pratique, accessible.",
    description: "Le Soleil 50 est le scooter idéal pour débuter : ultra-léger, simple et terriblement économique.",
    images: ["photo-1538895490524-0ded232a96d8", "photo-1597755269789-89407cf1a199"],
    colors: [
      { name: "Jaune Soleil", hex: "#F2C230" },
      { name: "Noir", hex: "#111111" },
    ],
    cc: 50,
    hp: 4,
    torque: "4 Nm",
    weight: 89,
    tank: 5,
    top: 45,
    conso: "1,8 L/100 km",
    gearbox: "Automatique",
    seat: 735,
    abs: false,
    stock: 30,
    rating: 4.4,
    highlights: ["Sans permis moto", "1,8 L / 100 km", "Ultra-léger", "Idéal premier deux-roues"],
  }),
  // ------------------------------ Trail
  moto({
    slug: "terra-250-mx",
    name: "Terra 250 MX",
    category: "trail",
    gender: "homme",
    price: 3_200_000,
    badge: "Nouveau",
    short: "Le motocross qui ne recule devant rien.",
    description:
      "Cadre périmétrique, suspensions longue course et moteur explosif : la Terra 250 MX est née pour la latérite, les bosses et les sauts.",
    images: ["photo-1542550546-88afdd84b64f", "photo-1517258307935-9764dad5d7de", "photo-1630949821332-3beae5adc9e2"],
    colors: [{ name: "Rouge Terre", hex: "#C81E1E" }],
    cc: 249,
    hp: 42,
    torque: "28 Nm",
    weight: 106,
    tank: 7,
    top: 125,
    conso: "4,5 L/100 km",
    gearbox: "5 rapports",
    seat: 955,
    abs: false,
    stock: 4,
    rating: 4.8,
    highlights: ["Suspensions 300 mm", "Seulement 106 kg", "Démarreur électrique", "Pneus crampons"],
  }),
  moto({
    slug: "savane-450-adventure",
    name: "Savane 450 Adventure",
    category: "trail",
    gender: "mixte",
    price: 5_200_000,
    badge: "Best-seller",
    short: "Le trail polyvalent pour explorer la Côte d'Ivoire.",
    description:
      "D'Abidjan à Man en passant par Yamoussoukro, la Savane 450 Adventure avale tous les revêtements. Protections, grand réservoir et confort deux places.",
    images: ["photo-1525013066836-c6090f0ad9d8", "photo-1609202748711-feef2cdc7da3"],
    colors: [
      { name: "Blanc Expédition", hex: "#EEEEEE" },
      { name: "Sable", hex: "#C2A878" },
    ],
    cc: 452,
    hp: 40,
    torque: "40 Nm",
    weight: 175,
    tank: 17,
    top: 160,
    conso: "3,8 L/100 km",
    gearbox: "6 rapports",
    seat: 825,
    abs: true,
    stock: 6,
    rating: 4.8,
    highlights: ["Autonomie 450 km", "ABS déconnectable", "Sabot moteur alu", "Porte-bagages renforcé"],
  }),
  moto({
    slug: "explorer-800-gt",
    name: "Explorer 800 GT",
    category: "trail",
    gender: "homme",
    price: 10_900_000,
    badge: "Exclusif",
    short: "Le grand trail premium, prêt pour l'aventure.",
    description:
      "Électronique complète, suspensions ajustables et équipement grand tourisme : l'Explorer 800 GT est prête pour traverser l'Afrique de l'Ouest.",
    images: ["photo-1770923898142-cffac04c2691", "photo-1770923898127-e3aa65026ac2"],
    colors: [{ name: "Blanc Glacier", hex: "#F4F6F8" }],
    cc: 799,
    hp: 95,
    torque: "87 Nm",
    weight: 229,
    tank: 20,
    top: 210,
    conso: "4,9 L/100 km",
    gearbox: "6 rapports + quickshifter",
    seat: 860,
    abs: true,
    stock: 2,
    rating: 4.9,
    highlights: ["Modes Off-road Pro", "Bulle réglable", "Poignées chauffantes", "Valises alu en option"],
  }),
  moto({
    slug: "brousse-200",
    name: "Brousse 200",
    category: "trail",
    gender: "mixte",
    price: 1_850_000,
    short: "Le trail rustique et increvable.",
    description: "Robuste, facile à réparer et sobre : la Brousse 200 est la moto de toutes les pistes, en ville comme au village.",
    images: ["photo-1687265769434-6930a0dc08ef", "photo-1582092722992-b2f960bafbfb"],
    colors: [{ name: "Rouge", hex: "#B91C1C" }],
    cc: 196,
    hp: 17,
    torque: "16 Nm",
    weight: 128,
    tank: 10,
    top: 115,
    conso: "2,8 L/100 km",
    gearbox: "5 rapports",
    seat: 840,
    abs: false,
    stock: 14,
    rating: 4.6,
    highlights: ["Mécanique simple", "Garde au sol 260 mm", "Pièces disponibles", "2,8 L / 100 km"],
  }),
  // ------------------------------ Utilitaires
  moto({
    slug: "pro-125-cargo",
    name: "Pro 125 Cargo",
    category: "utilitaires",
    gender: "homme",
    price: 950_000,
    badge: "Best-seller",
    short: "La moto des pros et des livreurs.",
    description:
      "Porte-bagages renforcé, moteur 125 cc éprouvé et consommation record : la Pro 125 Cargo est l'outil de travail le plus rentable du marché. Financement disponible pour les professionnels.",
    images: ["photo-1588756681780-9d5859fc2ca0", "photo-1673764845261-3b92371ce8be"],
    colors: [
      { name: "Noir", hex: "#111111" },
      { name: "Rouge", hex: "#B91C1C" },
    ],
    cc: 124,
    hp: 10,
    torque: "9,5 Nm",
    weight: 112,
    tank: 12,
    top: 100,
    conso: "1,9 L/100 km",
    gearbox: "4 rapports",
    seat: 780,
    abs: false,
    stock: 40,
    rating: 4.7,
    highlights: ["Porte-bagages 25 kg", "Autonomie 600 km", "Financement pro", "Entretien express 30 min"],
  }),
  // ------------------------------ Équipements
  gear({
    slug: "casque-integral-carbon-r",
    name: "Casque Intégral Carbon R",
    category: "casques",
    gender: "mixte",
    price: 285_000,
    badge: "Exclusif",
    short: "Coque carbone, 1 250 g, homologué ECE 22.06.",
    description: "Coque 100 % carbone, ventilation multi-canaux et écran Pinlock inclus. Le casque des pilotes exigeants.",
    images: ["photo-1590506995460-d0d9892b54da", "photo-1571819507488-0e1dfe7cc22d"],
    colors: [
      { name: "Noir / Rouge", hex: "#E10600" },
      { name: "Carbone", hex: "#222" },
    ],
    specs: [
      { label: "Homologation", value: "ECE 22.06" },
      { label: "Poids", value: "1 250 g" },
      { label: "Coque", value: "Fibre de carbone" },
      { label: "Tailles", value: "XS → XXL" },
      { label: "Écran", value: "Anti-buée, Pinlock inclus" },
    ],
    highlights: ["Coque carbone", "Pinlock inclus", "Intérieur lavable", "Prêt intercom"],
    stock: 15,
    rating: 4.9,
  }),
  gear({
    slug: "casque-racing-rosso",
    name: "Casque Racing Rosso",
    category: "casques",
    gender: "mixte",
    price: 145_000,
    badge: "Best-seller",
    short: "L'intégral sportif au meilleur prix.",
    description: "Coque polycarbonate, aérodynamisme travaillé et pare-soleil intégré.",
    images: ["photo-1494030575520-dd03dd6aeb04", "photo-1605669164963-491b2ddc050b"],
    colors: [{ name: "Rouge Rosso", hex: "#D10A0A" }],
    specs: [
      { label: "Homologation", value: "ECE 22.06" },
      { label: "Poids", value: "1 450 g" },
      { label: "Coque", value: "Polycarbonate" },
      { label: "Tailles", value: "XS → XXL" },
    ],
    highlights: ["Pare-soleil intégré", "Ventilation réglable", "Boucle micrométrique"],
    stock: 30,
    rating: 4.7,
  }),
  gear({
    slug: "casque-urban-white",
    name: "Casque Urban White",
    category: "casques",
    gender: "femme",
    price: 98_000,
    short: "Léger, élégant et parfaitement ventilé.",
    description: "Le casque urbain idéal pour les scooters et roadsters, avec doublure anti-transpiration.",
    images: ["photo-1627530980937-b8721b91506a", "photo-1623038868323-7d39ec58eefe"],
    colors: [
      { name: "Blanc", hex: "#F5F5F5" },
      { name: "Noir", hex: "#111" },
    ],
    specs: [
      { label: "Homologation", value: "ECE 22.06" },
      { label: "Poids", value: "1 300 g" },
      { label: "Tailles", value: "XS → XL" },
    ],
    highlights: ["Doublure anti-transpiration", "Ultra-léger", "Design épuré"],
    stock: 22,
    rating: 4.6,
  }),
  gear({
    slug: "blouson-cuir-noir-iconic",
    name: "Blouson Cuir Iconic",
    category: "blousons",
    gender: "homme",
    price: 235_000,
    badge: "Nouveau",
    short: "Cuir pleine fleur, protections CE niveau 2.",
    description: "Un blouson cuir intemporel, perforé pour la chaleur d'Abidjan, avec dorsale et coques coudes/épaules.",
    images: ["photo-1611004061243-b8cd8c3fc7ba", "photo-1628035514544-ebd32b766089"],
    colors: [{ name: "Noir", hex: "#0E0E0E" }],
    specs: [
      { label: "Matière", value: "Cuir de vachette 1,2 mm" },
      { label: "Protections", value: "CE niveau 2 (épaules, coudes, dos)" },
      { label: "Ventilation", value: "Panneaux perforés" },
      { label: "Tailles", value: "S → 3XL" },
    ],
    highlights: ["Cuir perforé", "Dorsale incluse", "Doublure amovible"],
    stock: 12,
    rating: 4.8,
  }),
  gear({
    slug: "veste-femme-moto-elle",
    name: "Veste Moto Elle",
    category: "blousons",
    gender: "femme",
    price: 175_000,
    badge: "Best-seller",
    short: "Coupe cintrée, protection totale.",
    description: "Une veste pensée pour la morphologie féminine, ventilée et ultra-protectrice, sans sacrifier le style.",
    images: ["photo-1761747439833-9ab9e385dfc5", "photo-1653725565489-dfddc2b4cbf0"],
    colors: [
      { name: "Noir", hex: "#111" },
      { name: "Rouge", hex: "#B0151B" },
    ],
    specs: [
      { label: "Matière", value: "Cuir souple + stretch" },
      { label: "Protections", value: "CE niveau 2" },
      { label: "Tailles", value: "XS → XL" },
    ],
    highlights: ["Coupe cintrée", "Ventilation zippée", "Bandes réfléchissantes"],
    stock: 10,
    rating: 4.9,
  }),
  gear({
    slug: "gants-racing-pro",
    name: "Gants Racing Pro",
    category: "gants",
    gender: "mixte",
    price: 65_000,
    short: "Coques carbone, paume renforcée.",
    description: "Gants manchette longue en cuir avec coques carbone et paume en Kevlar.",
    images: ["photo-1545284662-c3dda8bd045d", "photo-1787852984663-21e38ad3f247"],
    colors: [{ name: "Noir / Rouge", hex: "#E10600" }],
    specs: [
      { label: "Homologation", value: "EN 13594" },
      { label: "Matière", value: "Cuir chèvre + Kevlar" },
      { label: "Tailles", value: "S → XXL" },
    ],
    highlights: ["Tactile smartphone", "Coques carbone", "Pré-courbés"],
    stock: 35,
    rating: 4.7,
  }),
  gear({
    slug: "bottes-urban-rider",
    name: "Bottes Urban Rider",
    category: "bottes",
    gender: "mixte",
    price: 120_000,
    short: "Le look sneaker, la protection d'une botte.",
    description: "Chaussures montantes homologuées, renforts malléoles et semelle antidérapante.",
    images: ["photo-1605669226801-86285dacf048"],
    colors: [{ name: "Noir", hex: "#111" }],
    specs: [
      { label: "Homologation", value: "EN 13634" },
      { label: "Matière", value: "Cuir + textile respirant" },
      { label: "Pointures", value: "36 → 47" },
    ],
    highlights: ["Semelle antidérapante", "Renfort sélecteur", "Coque malléoles"],
    stock: 18,
    rating: 4.6,
  }),
  gear({
    slug: "kit-securite-antivol",
    name: "Kit Antivol Bloc-Disque + Alarme",
    category: "accessoires",
    gender: "mixte",
    price: 45_000,
    badge: "Promo",
    oldPrice: 55_000,
    short: "Alarme 110 dB et bloc-disque acier trempé.",
    description: "Protégez votre moto avec un bloc-disque alarmé de 110 dB et un câble de rappel.",
    images: ["photo-1582621883960-62079c316302", "photo-1558899412-db4a281fa0ed"],
    colors: [{ name: "Jaune / Noir", hex: "#F2C230" }],
    specs: [
      { label: "Alarme", value: "110 dB" },
      { label: "Matière", value: "Acier trempé" },
      { label: "Diamètre axe", value: "10 mm" },
    ],
    highlights: ["Alarme intégrée", "Câble de rappel", "Pochette de transport"],
    stock: 50,
    rating: 4.5,
  }),
];

export const motos = PRODUCTS.filter((p) => p.kind === "moto");
export const gearItems = PRODUCTS.filter((p) => p.kind === "equipement");
export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const getCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);

/* ----------------------------------- Services ----------------------------------- */

export const SERVICES = [
  {
    slug: "atelier",
    title: "Réparation en atelier",
    kicker: "Diagnostic offert",
    text: "Notre atelier équipé et nos mécaniciens certifiés prennent en charge toutes les marques : moteur, électricité, freinage, transmission, carrosserie.",
    image: PH.mechanic1,
    points: ["Diagnostic électronique", "Pièces d'origine garanties", "Devis gratuit en 30 min", "Véhicule de courtoisie"],
  },
  {
    slug: "domicile",
    title: "Réparation à domicile",
    kicker: "On vient à vous",
    text: "Panne, crevaison ou entretien : notre unité mobile intervient chez vous, au bureau ou au bord de la route partout dans le Grand Abidjan.",
    image: PH.tire,
    points: ["Intervention en moins de 2h", "Dépannage et remorquage", "Paiement Mobile Money", "7j/7 sur rendez-vous"],
  },
  {
    slug: "entretien",
    title: "Entretien & révision",
    kicker: "Formules sur mesure",
    text: "Vidange, chaîne, pneus, freins, révisions constructeur : des forfaits clairs pour garder votre moto au top et préserver sa garantie.",
    image: PH.mechanicWrench,
    points: ["Carnet d'entretien digital", "Rappels automatiques", "Contrats pros & flottes", "Lavage offert"],
  },
];

export const PLANS = [
  {
    name: "Essentiel",
    price: 25_000,
    period: "par révision",
    features: ["Vidange moteur + filtre", "Contrôle freins & éclairage", "Tension et graissage chaîne", "Pression des pneus"],
  },
  {
    name: "Premium",
    price: 55_000,
    period: "par révision",
    featured: true,
    features: [
      "Tout Essentiel",
      "Filtre à air + bougies",
      "Purge liquide de frein",
      "Diagnostic électronique",
      "Lavage détaillé offert",
    ],
  },
  {
    name: "Flotte Pro",
    price: 15_000,
    period: "par moto / mois",
    features: ["Entretien illimité planifié", "Intervention sur site", "Véhicule de remplacement", "Reporting mensuel"],
  },
];

/* --------------------------------- Points de vente -------------------------------- */

export interface Store {
  id: string;
  name: string;
  area: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
  hours: string;
  services: string[];
  main?: boolean;
}

/**
 * Le showroom principal correspond à l'adresse fournie par Ivoire Bike.
 * Les autres points sont des emplacements de démonstration à confirmer avec le client.
 */
export const STORES: Store[] = [
  {
    id: "showroom",
    name: "Ivoire Bike — Showroom principal",
    area: "Abidjan",
    address: "92P2+X5, Abidjan, Côte d'Ivoire",
    lat: 5.3874,
    lng: -3.9996,
    phone: BRAND.phone,
    hours: BRAND.hours,
    services: ["Vente motos", "Équipements", "Atelier", "Essais"],
    main: true,
  },
  {
    id: "yopougon",
    name: "Ivoire Bike Yopougon",
    area: "Yopougon",
    address: "Boulevard principal, Yopougon",
    lat: 5.3365,
    lng: -4.0742,
    phone: BRAND.phone,
    hours: BRAND.hours,
    services: ["Vente motos", "Atelier express"],
  },
  {
    id: "marcory",
    name: "Ivoire Bike Marcory",
    area: "Marcory",
    address: "Boulevard VGE, Marcory",
    lat: 5.3026,
    lng: -3.9891,
    phone: BRAND.phone,
    hours: BRAND.hours,
    services: ["Équipements", "Atelier"],
  },
  {
    id: "abobo",
    name: "Ivoire Bike Abobo",
    area: "Abobo",
    address: "Carrefour Abobo Gare",
    lat: 5.4318,
    lng: -4.0204,
    phone: BRAND.phone,
    hours: BRAND.hours,
    services: ["Vente motos", "Pièces détachées"],
  },
  {
    id: "bingerville",
    name: "Ivoire Bike Bingerville",
    area: "Bingerville",
    address: "Route de Bingerville",
    lat: 5.3553,
    lng: -3.8856,
    phone: BRAND.phone,
    hours: BRAND.hours,
    services: ["Réparation à domicile", "Entretien"],
  },
];

export const TESTIMONIALS = [
  {
    name: "Koffi A.",
    role: "Livreur, Cocody",
    text: "J'ai acheté deux Pro 125 pour mon activité. Le financement a été validé en 48h et l'entretien est ultra rapide.",
  },
  {
    name: "Aïcha K.",
    role: "Motarde, Riviera",
    text: "On m'a conseillée sans jamais me prendre de haut. Ma Lady Café est parfaite et j'ai eu un coaching offert !",
  },
  {
    name: "Jean-Marc D.",
    role: "Passionné, Marcory",
    text: "Le mécanicien est venu chez moi un dimanche pour une crevaison. Service impeccable, je recommande les yeux fermés.",
  },
  {
    name: "Fatou B.",
    role: "Étudiante, Yopougon",
    text: "Mon scooter Bella est magnifique. Paiement en plusieurs fois avec Mobile Money, super simple.",
  },
];
