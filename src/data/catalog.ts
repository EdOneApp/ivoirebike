export type Product = {
  visual?: "photo" | "concept";
  slug: string;
  name: string;
  category: string;
  type: "moto" | "equipement";
  image: string;
  tag: string;
  intro: string;
  details: string[];
  specs: [string, string][];
  colors: string[];
};
export const categories = [
  {
    slug: "urbaines",
    name: "Urbaines",
    line: "Le quotidien, en plus libre.",
    image: "city",
  },
  {
    slug: "scooters",
    name: "Scooters",
    line: "La ville vous va si bien.",
    image: "scooter",
  },
  {
    slug: "roadsters",
    name: "Roadsters",
    line: "Du caractère à chaque regard.",
    image: "roadster",
  },
  {
    slug: "aventures",
    name: "Aventure",
    line: "Ouvrez votre horizon.",
    image: "trail",
  },
];
export const products: Product[] = [
  {
    slug: "urban-125",
    name: "Urban 125",
    category: "urbaines",
    type: "moto",
    image: "city",
    tag: "Au quotidien",
    intro:
      "Une silhouette simple, une position naturelle et l’esprit pratique pour imaginer vos trajets de tous les jours.",
    details: [
      "Position de conduite droite",
      "Selle allongée et porte-bagages",
      "Format polyvalent pour les trajets urbains",
    ],
    specs: [
      ["Famille", "Urbaine"],
      ["Cylindrée indicative", "125 cm³"],
      ["Transmission envisagée", "Manuelle"],
      ["Usage", "Ville / quotidien"],
    ],
    colors: ["Noir & rouge"],
  },
  {
    slug: "motion-125",
    name: "Motion 125",
    category: "scooters",
    type: "moto",
    image: "scooter",
    tag: "Esprit libre",
    intro:
      "Une ligne élégante, un accès facile et un gabarit accueillant : une autre façon de traverser la ville.",
    details: ["Plancher accessible", "Selle confortable", "Style urbain épuré"],
    specs: [
      ["Famille", "Scooter"],
      ["Cylindrée indicative", "125 cm³"],
      ["Transmission envisagée", "Automatique"],
      ["Usage", "Ville / promenade"],
    ],
    colors: ["Ivoire & bordeaux"],
  },
  {
    slug: "pulse-250",
    name: "Pulse 250",
    category: "roadsters",
    type: "moto",
    image: "roadster",
    tag: "Le caractère",
    intro:
      "Une présence affirmée, des lignes tendues et une allure rouge et noire qui ne passe pas inaperçue.",
    details: [
      "Architecture de roadster",
      "Position légèrement engagée",
      "Signature rouge et noire",
    ],
    specs: [
      ["Famille", "Roadster"],
      ["Cylindrée indicative", "250 cm³"],
      ["Transmission envisagée", "Manuelle"],
      ["Usage", "Route / loisirs"],
    ],
    colors: ["Rouge & noir"],
  },
  {
    slug: "horizon-250",
    name: "Horizon 250",
    category: "aventures",
    type: "moto",
    image: "trail",
    tag: "Vers ailleurs",
    intro:
      "Une allure d’exploratrice, une bulle haute et l’envie de voir plus loin que votre prochain carrefour.",
    details: [
      "Posture de conduite haute",
      "Protection frontale",
      "Silhouette polyvalente de trail",
    ],
    specs: [
      ["Famille", "Trail"],
      ["Cylindrée indicative", "250 cm³"],
      ["Transmission envisagée", "Manuelle"],
      ["Usage", "Route / escapade"],
    ],
    colors: ["Sable & noir"],
  },
  {
    slug: "casque-integral",
    name: "Casque intégral",
    category: "protection",
    type: "equipement",
    image: "helmet",
    tag: "Bien protégé",
    intro:
      "Choisir un casque, c’est d’abord vérifier la taille, l’ajustement et l’homologation du modèle réellement proposé.",
    details: [
      "Essayage recommandé",
      "Homologation à contrôler sur le produit",
      "Visière et ventilation à comparer",
    ],
    specs: [
      ["Famille", "Casque"],
      ["Tailles", "À confirmer"],
      ["Homologation", "À vérifier sur le modèle réel"],
      ["Disponibilité", "Sur demande"],
    ],
    colors: ["Noir & rouge"],
  },
  {
    slug: "gants-route",
    name: "Gants de route",
    category: "protection",
    type: "equipement",
    image: "gloves",
    tag: "Gardez la main",
    intro:
      "Du confort au guidon et une protection à choisir selon votre pratique et la météo.",
    details: [
      "Vérifier la mobilité des doigts",
      "Contrôler les protections",
      "Choisir une taille bien ajustée",
    ],
    specs: [
      ["Famille", "Gants"],
      ["Tailles", "À confirmer"],
      ["Matière", "Selon modèle"],
      ["Disponibilité", "Sur demande"],
    ],
    colors: ["Noir"],
  },
  {
    slug: "veste-moto",
    name: "Veste de conduite",
    category: "protection",
    type: "equipement",
    image: "jacket",
    tag: "Prêt à partir",
    intro:
      "Une veste adaptée à votre morphologie et au climat pour mieux profiter du trajet.",
    details: [
      "Protections à vérifier",
      "Aération selon votre usage",
      "Essayage avec votre posture de conduite",
    ],
    specs: [
      ["Famille", "Veste"],
      ["Tailles", "À confirmer"],
      ["Protections", "Selon modèle réel"],
      ["Disponibilité", "Sur demande"],
    ],
    colors: ["Noir"],
  },
  {
    slug: "bottes-moto",
    name: "Bottines moto",
    category: "protection",
    type: "equipement",
    image: "boots",
    tag: "De bons appuis",
    intro:
      "Des appuis stables et un maintien à vérifier à l’essayage, sur la moto comme à pied.",
    details: [
      "Maintien de la cheville",
      "Semelle et grip à vérifier",
      "Confort à la marche",
    ],
    specs: [
      ["Famille", "Chaussures"],
      ["Pointures", "À confirmer"],
      ["Protection", "Selon modèle réel"],
      ["Disponibilité", "Sur demande"],
    ],
    colors: ["Noir"],
  },
];

products.push(
  ...([
    {
      slug: "roadster-vert",
      name: "Roadster vert",
      category: "roadsters",
      type: "moto",
      image: "real-bike-1",
      visual: "photo",
      tag: "Agile & affirmé",
      intro:
        "Une vraie moto photographiée pour explorer cet univers. Cette sélection d’inspiration ne présume pas de sa disponibilité chez Ivoire Bike.",
      details: [
        "Photographie d’un véhicule réel",
        "Version, cylindrée et équipements à confirmer",
        "Vérifier la position, le poids et les commandes à l’essai",
      ],
      specs: [
        ["Famille", "Roadster"],
        ["Version exacte", "À confirmer"],
        ["Caractéristiques", "Sur fiche du modèle réel"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["vert"],
    },
    {
      slug: "cross-jaune",
      name: "Cross jaune",
      category: "cross",
      type: "moto",
      image: "real-bike-2",
      visual: "photo",
      tag: "Esprit tout-terrain",
      intro:
        "Une vraie moto photographiée pour explorer cet univers. Cette sélection d’inspiration ne présume pas de sa disponibilité chez Ivoire Bike.",
      details: [
        "Photographie d’un véhicule réel",
        "Version, cylindrée et équipements à confirmer",
        "Vérifier la position, le poids et les commandes à l’essai",
      ],
      specs: [
        ["Famille", "Tout-terrain"],
        ["Version exacte", "À confirmer"],
        ["Caractéristiques", "Sur fiche du modèle réel"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["Cross jaune"],
    },
    {
      slug: "sport-graphite",
      name: "Sport graphite",
      category: "sportives",
      type: "moto",
      image: "real-bike-5",
      visual: "photo",
      tag: "Grand caractère",
      intro:
        "Une vraie moto photographiée pour explorer cet univers. Cette sélection d’inspiration ne présume pas de sa disponibilité chez Ivoire Bike.",
      details: [
        "Photographie d’un véhicule réel",
        "Version, cylindrée et équipements à confirmer",
        "Vérifier la position, le poids et les commandes à l’essai",
      ],
      specs: [
        ["Famille", "Sportive"],
        ["Version exacte", "À confirmer"],
        ["Caractéristiques", "Sur fiche du modèle réel"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["graphite"],
    },
    {
      slug: "sport-bleu-blanc",
      name: "Sport bleu & blanc",
      category: "sportives",
      type: "moto",
      image: "real-bike-6",
      visual: "photo",
      tag: "Ligne sportive",
      intro:
        "Une vraie moto photographiée pour explorer cet univers. Cette sélection d’inspiration ne présume pas de sa disponibilité chez Ivoire Bike.",
      details: [
        "Photographie d’un véhicule réel",
        "Version, cylindrée et équipements à confirmer",
        "Vérifier la position, le poids et les commandes à l’essai",
      ],
      specs: [
        ["Famille", "Sportive"],
        ["Version exacte", "À confirmer"],
        ["Caractéristiques", "Sur fiche du modèle réel"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["bleu & blanc"],
    },
    {
      slug: "sport-cyan",
      name: "Sport cyan",
      category: "sportives",
      type: "moto",
      image: "real-bike-7",
      visual: "photo",
      tag: "Une autre allure",
      intro:
        "Une vraie moto photographiée pour explorer cet univers. Cette sélection d’inspiration ne présume pas de sa disponibilité chez Ivoire Bike.",
      details: [
        "Photographie d’un véhicule réel",
        "Version, cylindrée et équipements à confirmer",
        "Vérifier la position, le poids et les commandes à l’essai",
      ],
      specs: [
        ["Famille", "Sportive"],
        ["Version exacte", "À confirmer"],
        ["Caractéristiques", "Sur fiche du modèle réel"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["cyan"],
    },
    {
      slug: "sport-vert",
      name: "Sport vert",
      category: "sportives",
      type: "moto",
      image: "real-bike-8",
      visual: "photo",
      tag: "Esprit sportif",
      intro:
        "Une vraie moto photographiée pour explorer cet univers. Cette sélection d’inspiration ne présume pas de sa disponibilité chez Ivoire Bike.",
      details: [
        "Photographie d’un véhicule réel",
        "Version, cylindrée et équipements à confirmer",
        "Vérifier la position, le poids et les commandes à l’essai",
      ],
      specs: [
        ["Famille", "Sportive"],
        ["Version exacte", "À confirmer"],
        ["Caractéristiques", "Sur fiche du modèle réel"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["vert"],
    },
    {
      slug: "sport-noir",
      name: "Sport noir",
      category: "sportives",
      type: "moto",
      image: "real-bike-9",
      visual: "photo",
      tag: "Présence discrète",
      intro:
        "Une vraie moto photographiée pour explorer cet univers. Cette sélection d’inspiration ne présume pas de sa disponibilité chez Ivoire Bike.",
      details: [
        "Photographie d’un véhicule réel",
        "Version, cylindrée et équipements à confirmer",
        "Vérifier la position, le poids et les commandes à l’essai",
      ],
      specs: [
        ["Famille", "Sportive"],
        ["Version exacte", "À confirmer"],
        ["Caractéristiques", "Sur fiche du modèle réel"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["noir"],
    },
    {
      slug: "trail-routier",
      name: "Trail routier",
      category: "aventures",
      type: "moto",
      image: "real-bike-11",
      visual: "photo",
      tag: "Voir plus loin",
      intro:
        "Une vraie moto photographiée pour explorer cet univers. Cette sélection d’inspiration ne présume pas de sa disponibilité chez Ivoire Bike.",
      details: [
        "Photographie d’un véhicule réel",
        "Version, cylindrée et équipements à confirmer",
        "Vérifier la position, le poids et les commandes à l’essai",
      ],
      specs: [
        ["Famille", "Trail"],
        ["Version exacte", "À confirmer"],
        ["Caractéristiques", "Sur fiche du modèle réel"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["Trail routier"],
    },
    {
      slug: "classique-bronze",
      name: "Classique bronze",
      category: "classiques",
      type: "moto",
      image: "real-bike-12",
      visual: "photo",
      tag: "L’essentiel, autrement",
      intro:
        "Une vraie moto photographiée pour explorer cet univers. Cette sélection d’inspiration ne présume pas de sa disponibilité chez Ivoire Bike.",
      details: [
        "Photographie d’un véhicule réel",
        "Version, cylindrée et équipements à confirmer",
        "Vérifier la position, le poids et les commandes à l’essai",
      ],
      specs: [
        ["Famille", "Classique"],
        ["Version exacte", "À confirmer"],
        ["Caractéristiques", "Sur fiche du modèle réel"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["Classique bronze"],
    },
    {
      slug: "sport-bleu",
      name: "Sport bleu",
      category: "sportives",
      type: "moto",
      image: "real-bike-13",
      visual: "photo",
      tag: "Lignes tendues",
      intro:
        "Une vraie moto photographiée pour explorer cet univers. Cette sélection d’inspiration ne présume pas de sa disponibilité chez Ivoire Bike.",
      details: [
        "Photographie d’un véhicule réel",
        "Version, cylindrée et équipements à confirmer",
        "Vérifier la position, le poids et les commandes à l’essai",
      ],
      specs: [
        ["Famille", "Sportive"],
        ["Version exacte", "À confirmer"],
        ["Caractéristiques", "Sur fiche du modèle réel"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["bleu"],
    },
    {
      slug: "sport-rouge-blanc",
      name: "Sport rouge & blanc",
      category: "sportives",
      type: "moto",
      image: "real-bike-14",
      visual: "photo",
      tag: "Rouge en tête",
      intro:
        "Une vraie moto photographiée pour explorer cet univers. Cette sélection d’inspiration ne présume pas de sa disponibilité chez Ivoire Bike.",
      details: [
        "Photographie d’un véhicule réel",
        "Version, cylindrée et équipements à confirmer",
        "Vérifier la position, le poids et les commandes à l’essai",
      ],
      specs: [
        ["Famille", "Sportive"],
        ["Version exacte", "À confirmer"],
        ["Caractéristiques", "Sur fiche du modèle réel"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["rouge & blanc"],
    },
    {
      slug: "honda-rouge",
      name: "Honda rouge",
      category: "sportives",
      type: "moto",
      image: "honda-cb300r",
      visual: "photo",
      tag: "La moto de l’ouverture",
      intro:
        "La vraie moto photographiée de notre showroom numérique. Une inspiration Honda rouge, sans prétendre à un stock disponible ou à une affiliation de concession.",
      details: [
        "Photographie détourée conservée sans déformation",
        "Modèle et version exacts à vérifier",
        "Disponibilité chez Ivoire Bike à confirmer",
      ],
      specs: [
        ["Famille", "Sportive à carénage"],
        ["Marque photographiée", "Honda"],
        ["Version exacte", "À confirmer"],
        ["Disponibilité", "Non confirmée"],
      ],
      colors: ["Rouge"],
    },
    {
      slug: "casque-selection-2",
      name: "Casque orange graphique",
      category: "casques",
      type: "equipement",
      image: "real-helmet-2",
      visual: "photo",
      tag: "Protéger votre trajet",
      intro:
        "Une photographie d’équipement pour vous aider à préciser le style recherché. L’ajustement, l’homologation et la version réellement proposée doivent être contrôlés avant achat.",
      details: [
        "Essayage et taille à confirmer",
        "Homologation à vérifier sur le produit réel",
        "Visière, ventilation et confort à examiner",
      ],
      specs: [
        ["Famille", "Casque"],
        ["Taille", "À confirmer"],
        ["Homologation", "À vérifier sur le modèle réel"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["Selon modèle"],
    },
    {
      slug: "casque-selection-3",
      name: "Casque cross fluo",
      category: "casques",
      type: "equipement",
      image: "real-helmet-3",
      visual: "photo",
      tag: "Protéger votre trajet",
      intro:
        "Une photographie d’équipement pour vous aider à préciser le style recherché. L’ajustement, l’homologation et la version réellement proposée doivent être contrôlés avant achat.",
      details: [
        "Essayage et taille à confirmer",
        "Homologation à vérifier sur le produit réel",
        "Visière, ventilation et confort à examiner",
      ],
      specs: [
        ["Famille", "Casque"],
        ["Taille", "À confirmer"],
        ["Homologation", "À vérifier sur le modèle réel"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["Selon modèle"],
    },
    {
      slug: "casque-selection-4",
      name: "Casque intégral rouge",
      category: "casques",
      type: "equipement",
      image: "real-helmet-4",
      visual: "photo",
      tag: "Protéger votre trajet",
      intro:
        "Une photographie d’équipement pour vous aider à préciser le style recherché. L’ajustement, l’homologation et la version réellement proposée doivent être contrôlés avant achat.",
      details: [
        "Essayage et taille à confirmer",
        "Homologation à vérifier sur le produit réel",
        "Visière, ventilation et confort à examiner",
      ],
      specs: [
        ["Famille", "Casque"],
        ["Taille", "À confirmer"],
        ["Homologation", "À vérifier sur le modèle réel"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["Selon modèle"],
    },
    {
      slug: "casque-selection-5",
      name: "Casque route rouge & blanc",
      category: "casques",
      type: "equipement",
      image: "real-helmet-5",
      visual: "photo",
      tag: "Protéger votre trajet",
      intro:
        "Une photographie d’équipement pour vous aider à préciser le style recherché. L’ajustement, l’homologation et la version réellement proposée doivent être contrôlés avant achat.",
      details: [
        "Essayage et taille à confirmer",
        "Homologation à vérifier sur le produit réel",
        "Visière, ventilation et confort à examiner",
      ],
      specs: [
        ["Famille", "Casque"],
        ["Taille", "À confirmer"],
        ["Homologation", "À vérifier sur le modèle réel"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["Selon modèle"],
    },
    {
      slug: "casque-selection-6",
      name: "Casque jet graphique",
      category: "casques",
      type: "equipement",
      image: "real-helmet-6",
      visual: "photo",
      tag: "Protéger votre trajet",
      intro:
        "Une photographie d’équipement pour vous aider à préciser le style recherché. L’ajustement, l’homologation et la version réellement proposée doivent être contrôlés avant achat.",
      details: [
        "Essayage et taille à confirmer",
        "Homologation à vérifier sur le produit réel",
        "Visière, ventilation et confort à examiner",
      ],
      specs: [
        ["Famille", "Casque"],
        ["Taille", "À confirmer"],
        ["Homologation", "À vérifier sur le modèle réel"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["Selon modèle"],
    },
    {
      slug: "topcase",
      name: "Top-case urbain",
      category: "accessoires",
      type: "equipement",
      image: "topcase",
      tag: "Le sens du détail",
      intro:
        "Emportez l’essentiel avec un coffre à choisir selon le porte-bagages et la charge autorisée de votre moto.",
      details: [
        "Illustration de gamme",
        "Compatibilité à contrôler avant achat",
        "Référence, pose et prix sur demande",
      ],
      specs: [
        ["Famille", "Accessoires"],
        ["Compatibilité", "À vérifier selon la moto"],
        ["Référence", "À confirmer"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["Selon modèle"],
    },
    {
      slug: "phone-holder",
      name: "Support téléphone",
      category: "accessoires",
      type: "equipement",
      image: "phone-holder",
      tag: "Le sens du détail",
      intro:
        "Gardez votre navigation à portée de regard, avec un support compatible et correctement installé.",
      details: [
        "Illustration de gamme",
        "Compatibilité à contrôler avant achat",
        "Référence, pose et prix sur demande",
      ],
      specs: [
        ["Famille", "Accessoires"],
        ["Compatibilité", "À vérifier selon la moto"],
        ["Référence", "À confirmer"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["Selon modèle"],
    },
    {
      slug: "tire",
      name: "Pneu route",
      category: "pieces",
      type: "equipement",
      image: "tire",
      tag: "Le sens du détail",
      intro:
        "Le bon pneu se choisit selon la dimension, les indices et les préconisations du constructeur.",
      details: [
        "Illustration de gamme",
        "Compatibilité à contrôler avant achat",
        "Référence, pose et prix sur demande",
      ],
      specs: [
        ["Famille", "Pieces"],
        ["Compatibilité", "À vérifier selon la moto"],
        ["Référence", "À confirmer"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["Selon modèle"],
    },
    {
      slug: "chain-kit",
      name: "Kit chaîne",
      category: "pieces",
      type: "equipement",
      image: "chain-kit",
      tag: "Le sens du détail",
      intro:
        "Une transmission à sélectionner selon la référence exacte de votre moto et à faire poser selon les règles du constructeur.",
      details: [
        "Illustration de gamme",
        "Compatibilité à contrôler avant achat",
        "Référence, pose et prix sur demande",
      ],
      specs: [
        ["Famille", "Pieces"],
        ["Compatibilité", "À vérifier selon la moto"],
        ["Référence", "À confirmer"],
        ["Disponibilité", "Sur demande"],
      ],
      colors: ["Selon modèle"],
    },
  ] as Product[]),
);
categories.push(
  ...[
    {
      slug: "sportives",
      name: "Sportives",
      line: "Une présence qui marque.",
      image: "real-bike-14",
    },
    {
      slug: "classiques",
      name: "Classiques",
      line: "Le charme de l’essentiel.",
      image: "real-bike-12",
    },
    {
      slug: "cross",
      name: "Tout-terrain",
      line: "Un autre terrain de jeu.",
      image: "real-bike-2",
    },
  ],
);
export const services = [
  {
    slug: "reparation",
    title: "Réparation en atelier",
    line: "Un souci ? On fait le point.",
    image: "workshop",
    text: "Décrivez les symptômes, le modèle et ce qui a changé. Une inspection et un devis doivent précéder toute réparation.",
    items: [
      "Diagnostic à convenir",
      "Freinage et partie cycle",
      "Électricité et démarrage",
      "Moteur et transmission",
    ],
    label: "Demander un diagnostic",
  },
  {
    slug: "domicile",
    title: "Intervention à domicile",
    line: "L’atelier vient à votre rencontre.",
    image: "detail",
    text: "Une moto immobilisée ? Indiquez votre quartier et le problème rencontré. La faisabilité, la zone et les frais de déplacement seront confirmés par l’équipe.",
    items: [
      "Qualification du problème",
      "Zone à confirmer",
      "Intervention selon faisabilité",
      "Créneau validé avec vous",
    ],
    label: "Demander une intervention",
  },
  {
    slug: "entretien",
    title: "Entretien & suivi",
    line: "Le plaisir se prépare.",
    image: "detail",
    text: "Préparez l’entretien avec le kilométrage, le carnet constructeur et vos observations. Le programme dépend toujours du modèle réel.",
    items: [
      "Vidange selon préconisations",
      "Contrôle freins et pneumatiques",
      "Tension et lubrification de chaîne",
      "Batterie et éclairage",
    ],
    label: "Préparer mon entretien",
  },
];
export const guides = [
  {
    slug: "choisir-sa-moto",
    title: "Votre première moto, sans vous tromper.",
    category: "Bien choisir",
    text: "Commencez par vos trajets, puis par votre confort. La bonne moto se choisit à l’essayage, avec vos deux pieds au sol et des commandes faciles à atteindre.",
    steps: [
      [
        "Votre usage",
        "Ville dense, trajets longs, déplacements professionnels ou loisirs : listez les situations les plus fréquentes.",
      ],
      [
        "Votre position",
        "La hauteur de selle, le poids, la position du guidon et la facilité des manœuvres comptent plus qu’une catégorie homme ou femme.",
      ],
      [
        "Votre essai",
        "Demandez les conditions d’un essai, les documents du véhicule et les caractéristiques du modèle réellement disponible.",
      ],
    ],
  },
  {
    slug: "preparer-son-trajet",
    title: "Avant de partir, prenez une minute.",
    category: "Sur la route",
    text: "Quelques vérifications simples complètent l’entretien prévu par le constructeur. Elles ne remplacent pas une inspection mécanique.",
    steps: [
      [
        "Regardez",
        "Pneus, éclairage et éventuelles fuites : observez votre moto avant de rouler.",
      ],
      [
        "Équipez-vous",
        "Un casque adapté et attaché, des gants, une veste et des chaussures protectrices vous accompagnent sur chaque trajet.",
      ],
      [
        "Anticipez",
        "Vérifiez la météo, la charge et votre itinéraire. En cas de doute mécanique, arrêtez-vous en sécurité et contactez un professionnel.",
      ],
    ],
  },
  {
    slug: "entretenir-sa-moto",
    title: "Entretenir, c’est aussi profiter.",
    category: "À l’atelier",
    text: "Le carnet du constructeur reste votre référence. Les intervalles et produits varient d’un modèle à l’autre.",
    steps: [
      [
        "Notez",
        "Conservez le kilométrage, les dates et les interventions effectuées.",
      ],
      [
        "Surveillez",
        "Un bruit inhabituel, une perte de puissance ou une modification du freinage mérite un contrôle.",
      ],
      [
        "Préparez",
        "Avant un rendez-vous, partagez les symptômes et l’historique avec le mécanicien. Demandez un devis avant travaux.",
      ],
    ],
  },
];
export const contact = {
  phone: "+225 01 60 70 00 00",
  tel: "tel:+2250160700000",
  wa: "https://wa.me/2250160700000",
  maps: "https://maps.app.goo.gl/nxFUA8DtPSMVchdy8?g_st=iw",
  lat: 5.3874,
  lng: -3.9996,
  address: "Cocody, Abidjan · Côte d’Ivoire",
};
export const catalogNotice =
  "Sélection illustrative : noms, visuels et caractéristiques de démonstration. Modèles réels, prix, disponibilité et garanties à confirmer auprès d’Ivoire Bike.";
