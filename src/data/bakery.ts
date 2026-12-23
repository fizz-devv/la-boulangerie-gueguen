export const SITE_URL = "https://la-boulangerie-gueguen.vercel.app";

export const BAKERY = {
  name: "La Boulangerie Guéguen",
  legalName: "LA BOULANGERIE GUEGUEN",
  owners: "Yannick & Stéphanie Guéguen",
  manager: "Yannick Guéguen",
  siren: "903 756 963",
  siret: "903 756 963 00018",
  naf: "10.71C — Boulangerie et boulangerie-pâtisserie",
  founded: "Novembre 2021",
  organicCert: "Agriculture Biologique · Bureau Veritas Certification France",
  organicSince: "Novembre 2021",
  street: "5 Place Saint-Joseph",
  postalCode: "29590",
  city: "Le Faou",
  department: "Finistère (29)",
  region: "Bretagne",
  fullAddress: "5 Place Saint-Joseph, 29590 Le Faou",
  lat: 48.297205,
  lng: -4.180632,
  phone: "02 98 81 90 65",
  phoneHref: "tel:+33298819065",
  mobile: "06 08 97 50 60",
  mobileHref: "tel:+33608975060",
  email: "boulangeriegueguen@gmail.com",
  emailHref: "mailto:boulangeriegueguen@gmail.com",
  facebookUrl: "https://www.facebook.com/boulangeriegueguen",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=La+Boulangerie+Gu%C3%A9guen+5+Place+Saint-Joseph+29590+Le+Faou",
  googleDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=48.297205,-4.180632",
  googleEmbedUrl:
    "https://www.google.com/maps?q=48.297205,-4.180632&z=16&output=embed",
  rating: "4,5",
  reviewCount: 194,
  payments: ["Carte bancaire", "Paiement sans contact", "Titres Sodexo"],
  access: "Vente à emporter · Parking PMR à proximité",
};

export interface OpeningDay {
  day: string;
  short: string;
  hours: string;
  isClosed?: boolean;
  isContinuous?: boolean;
  opens?: string;
  closes?: string;
  opens2?: string;
  closes2?: string;
}

export const OPENING_HOURS: OpeningDay[] = [
  { day: "Lundi", short: "Lun", hours: "Fermé", isClosed: true },
  {
    day: "Mardi",
    short: "Mar",
    hours: "7h00 – 13h30 / 15h00 – 19h00",
    opens: "07:00",
    closes: "13:30",
    opens2: "15:00",
    closes2: "19:00",
  },
  {
    day: "Mercredi",
    short: "Mer",
    hours: "7h00 – 19h00",
    isContinuous: true,
    opens: "07:00",
    closes: "19:00",
  },
  {
    day: "Jeudi",
    short: "Jeu",
    hours: "7h00 – 13h30 / 15h00 – 19h00",
    opens: "07:00",
    closes: "13:30",
    opens2: "15:00",
    closes2: "19:00",
  },
  {
    day: "Vendredi",
    short: "Ven",
    hours: "7h00 – 19h00",
    isContinuous: true,
    opens: "07:00",
    closes: "19:00",
  },
  {
    day: "Samedi",
    short: "Sam",
    hours: "7h00 – 13h30 / 15h00 – 19h00",
    opens: "07:00",
    closes: "13:30",
    opens2: "15:00",
    closes2: "19:00",
  },
  {
    day: "Dimanche",
    short: "Dim",
    hours: "7h00 – 13h00",
    opens: "07:00",
    closes: "13:00",
  },
];

export const BREAD_LIST = [
  {
    name: "Baguette de tradition française",
    note: "Farine Label Rouge, croûte dorée et mie alvéolée",
    tag: "Label Rouge",
    price: "1,05 €",
  },
  {
    name: "Gamme de pains certifiés Bio",
    note: "Façonnés au fournil et vendus au poids",
    tag: "Bio",
    price: "Au poids",
  },
  {
    name: "Boule aux céréales",
    note: "Céréales torréfiées sur place, graines généreuses dans la mie",
    tag: "Maison",
    price: "En boutique",
  },
  {
    name: "Pain sarrasin, comté & noix",
    note: "Alliance rustique appréciée pour l’apéritif ou les plateaux",
    tag: "Spécial",
    price: "En boutique",
  },
  {
    name: "Pains blancs & classiques du quotidien",
    note: "Cuisson fraîche tout au long de la journée",
    tag: "Classique",
    price: "En boutique",
  },
];

export const VIENNOISERIES = [
  {
    name: "Croissants pur beurre & au sarrasin",
    note: "Feuilletage croustillant, version nature ou au blé noir",
  },
  {
    name: "Pains au chocolat",
    note: "Généreux, façonnés avec deux barres de chocolat",
  },
  {
    name: "Chaussons aux pommes",
    note: "Compote gourmande garnie de morceaux de pommes",
  },
  {
    name: "Brioches maison",
    note: "Nature, aux fruits, pépites de chocolat ou chocolat blanc–citron",
  },
];

export const PASTRIES_AND_BRETON = [
  {
    name: "Kouign-amann",
    note: "Beurre, sucre et pâte feuilletée caramélisée selon la tradition bretonne",
  },
  {
    name: "Crêpes fraîches",
    note: "Préparées trois fois par semaine à la boutique",
  },
  {
    name: "Gâteau breton & palets bretons",
    note: "Sablés dorés pur beurre, déclinaisons aux pommes, caramel ou sarrasin",
  },
  {
    name: "Éclairs, millefeuille & choux à la crème",
    note: "Classiques de vitrine, dont éclair au spéculoos — env. 3,00 € à 3,50 €",
  },
  {
    name: "Tartes de saison",
    note: "Dont tarte pommes–caramel–amandes et créations fruitées",
  },
  {
    name: "Cookies & douceurs à partager",
    note: "Cookies macadamia chocolat blanc, gâteaux d’anniversaire & pièces montées sur commande",
  },
];

export const SNACKING_ITEMS = [
  {
    name: "Sandwichs frais sur pain tradition ou spéciaux",
    detail: "Poulet curry, Thon, Camembert, Classique — env. 4,80 €",
  },
  {
    name: "Quiches & pizzas artisanales",
    detail: "Garnitures salées cuites au fournil chaque matin",
  },
  {
    name: "Salades fraîches à emporter",
    detail: "Complète, César et compositions du moment",
  },
  {
    name: "Petits pains apéritifs & traiteur",
    detail: "Assortiments pour vos réceptions et repas de famille — sur commande",
  },
];

export const REVIEWS = [
  {
    author: "Florence M.",
    text: "Cookies macadamia chocolat blanc, cuisson parfaite et peu sucré. Gâteau breton pommes caramel sarrasin incroyable, et pains spéciaux très bons.",
    rating: 5,
  },
  {
    author: "Cassandre C.",
    text: "Les sandwiches sont savoureux et les desserts généreux. Éclair au spéculoos bien garni et tarte pommes caramel amandes à tomber.",
    rating: 5,
  },
  {
    author: "Patricia L.",
    text: "Le pain et les viennoiseries sont excellents, l’équipe est toujours souriante et les prix restent raisonnables. Une adresse fidélisante !",
    rating: 5,
  },
  {
    author: "Jonathan D.",
    text: "Si vous cherchez du vrai pain, fait avec amour et savoir-faire, cette adresse sur la place Saint-Joseph est la bonne.",
    rating: 5,
  },
];

export const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/fournil", label: "Pains & Fournil" },
  { href: "/douceurs", label: "Viennoiseries & Pâtisseries" },
  { href: "/traiteur", label: "Pause Midi & Traiteur" },
  { href: "/boutique", label: "Boutique & Horaires" },
];
