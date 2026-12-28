/**
 * Madina Bot — curated, bilingual knowledge base.
 *
 * This is a free, deterministic FAQ engine (no external API). Each intent
 * carries trigger keywords and a factual answer in both languages, plus
 * optional link chips. Keep answers to what the site actually states; for
 * anything specific we can't verify here (exact training times, fees),
 * stay general and point to the relevant page or WhatsApp.
 */

export type BotLocale = "en" | "fr";

export interface BotLink {
  label: { en: string; fr: string };
  href: string;
  external?: boolean;
}

export interface BotIntent {
  id: string;
  /** Lowercased trigger terms per language. Accents/punctuation are stripped at match time. */
  keywords: { en: string[]; fr: string[] };
  answer: { en: string; fr: string };
  links?: BotLink[];
}

export const WHATSAPP_NUMBER = "233559602056";
export const CONTACT_EMAIL = "themadinacourt@gmail.com";

export const BOT_INTENTS: BotIntent[] = [
  {
    id: "register",
    keywords: {
      en: ["register", "sign up", "signup", "join to play", "how do i play", "play here", "become a player", "enrol", "enroll", "membership"],
      fr: ["inscrire", "inscription", "s'inscrire", "jouer", "comment jouer", "devenir joueur", "adhesion", "rejoindre pour jouer"],
    },
    answer: {
      en: "Anyone can play at Madina — all ages and all levels, girls and boys, women and men. Registration is free and takes a couple of minutes. Fill the form once and the team will confirm you and keep you posted about sessions.",
      fr: "Tout le monde peut jouer à Madina — tous les âges et tous les niveaux, filles et garçons, femmes et hommes. L'inscription est gratuite et prend deux minutes. Remplissez le formulaire une fois et l'équipe vous confirmera et vous tiendra au courant des séances.",
    },
    links: [{ label: { en: "Register to play", fr: "S'inscrire pour jouer" }, href: "/register" }],
  },
  {
    id: "training",
    keywords: {
      en: ["training", "train", "practice", "coaching", "coach", "sessions", "drills", "when do you train", "schedule"],
      fr: ["entrainement", "entrainer", "entra\u00eenement", "coaching", "coach", "seances", "s\u00e9ances", "exercices", "horaire", "programme"],
    },
    answer: {
      en: "We run regular training and coached sessions for players who want to improve. For the current schedule and what to bring, check the Training page — or ask the team directly on WhatsApp.",
      fr: "Nous proposons des entraînements réguliers et des séances encadrées pour les joueurs qui veulent progresser. Pour l'horaire actuel et ce qu'il faut apporter, consultez la page Entraînement — ou demandez directement à l'équipe sur WhatsApp.",
    },
    links: [{ label: { en: "Training", fr: "Entraînement" }, href: "/training" }],
  },
  {
    id: "kids",
    keywords: {
      en: ["kids", "children", "child", "youth", "my son", "my daughter", "young", "junior", "age limit", "how old"],
      fr: ["enfants", "enfant", "jeunes", "mon fils", "ma fille", "jeune", "junior", "age minimum", "\u00e2ge"],
    },
    answer: {
      en: "Yes — there's a kids program to get younger players into basketball safely, with coaching and structure. You can enrol a child through the Kids page.",
      fr: "Oui — il y a un programme pour enfants qui initie les plus jeunes au basket en toute sécurité, avec encadrement et structure. Vous pouvez inscrire un enfant via la page Enfants.",
    },
    links: [{ label: { en: "Kids program", fr: "Programme enfants" }, href: "/kids" }],
  },
  {
    id: "book",
    keywords: {
      en: ["book", "booking", "rent", "reserve", "reservation", "hire the court", "use the court", "event", "tournament", "match slot"],
      fr: ["reserver", "r\u00e9server", "reservation", "r\u00e9servation", "louer", "louer le terrain", "utiliser le terrain", "evenement", "\u00e9v\u00e9nement", "tournoi", "creneau", "cr\u00e9neau"],
    },
    answer: {
      en: "You can request the court for a training, a match or an event. Pick a date and time slot (morning, late morning, afternoon or evening) on the Booking page, and the team will confirm. Visitors are welcome during open, unreserved hours.",
      fr: "Vous pouvez demander le terrain pour un entraînement, un match ou un événement. Choisissez une date et un créneau (matin, fin de matinée, après-midi ou soir) sur la page Réserver, et l'équipe confirmera. Les visiteurs sont bienvenus pendant les heures libres non réservées.",
    },
    links: [{ label: { en: "Book the court", fr: "Réserver le terrain" }, href: "/book" }],
  },
  {
    id: "cost",
    keywords: {
      en: ["cost", "price", "fee", "fees", "how much", "free", "pay", "payment", "charge", "money to play"],
      fr: ["cout", "co\u00fbt", "prix", "frais", "combien", "gratuit", "payer", "paiement", "tarif"],
    },
    answer: {
      en: "Playing and registering are free — Madina is a community court. Special bookings for events or leagues may be arranged with the team. If you have a specific booking in mind, message the team on WhatsApp and they'll help.",
      fr: "Jouer et s'inscrire est gratuit — Madina est un terrain communautaire. Des réservations spéciales pour des événements ou des ligues peuvent être arrangées avec l'équipe. Pour une réservation précise, écrivez à l'équipe sur WhatsApp et elle vous aidera.",
    },
    links: [{ label: { en: "Book the court", fr: "Réserver le terrain" }, href: "/book" }],
  },
  {
    id: "location",
    keywords: {
      en: ["where", "location", "address", "directions", "find you", "map", "how to get there", "which area", "located"],
      fr: ["ou", "o\u00f9", "adresse", "emplacement", "situe", "situ\u00e9", "localisation", "comment venir", "quartier", "carte", "trouver"],
    },
    answer: {
      en: "The court is in Libya Quarters, Madina, Accra, Ghana. Come by during open hours to play, or message the team on WhatsApp if you need directions.",
      fr: "Le terrain se trouve à Libya Quarters, Madina, Accra, Ghana. Passez pendant les heures libres pour jouer, ou écrivez à l'équipe sur WhatsApp si vous avez besoin d'indications.",
    },
    links: [{ label: { en: "Contact", fr: "Contact" }, href: "/contact" }],
  },
  {
    id: "about",
    keywords: {
      en: ["about", "who are you", "story", "history", "what is madina", "the project", "community", "built the court", "renovation"],
      fr: ["a propos", "\u00e0 propos", "qui etes vous", "histoire", "c'est quoi madina", "le projet", "communaute", "communaut\u00e9", "construit", "renovation", "r\u00e9novation"],
    },
    answer: {
      en: "Madina Basketball is a community-built court in Libya Quarters, Accra. The community came together to renovate an abandoned court — it's been active since June 2025 and now hosts training, games and events. The Journey page tells the full story.",
      fr: "Madina Basketball est un terrain construit par la communauté à Libya Quarters, Accra. La communauté s'est rassemblée pour rénover un terrain à l'abandon — il est actif depuis juin 2025 et accueille désormais entraînements, matchs et événements. La page Parcours raconte toute l'histoire.",
    },
    links: [
      { label: { en: "About", fr: "À propos" }, href: "/about" },
      { label: { en: "Our journey", fr: "Notre parcours" }, href: "/journey" },
    ],
  },
  {
    id: "transparency",
    keywords: {
      en: ["transparency", "funding", "funds", "donation", "donate", "money raised", "cost of court", "finances", "budget", "where did the money go"],
      fr: ["transparence", "financement", "fonds", "don", "donner", "montant collecte", "collect\u00e9", "finances", "budget", "ou est passe l'argent"],
    },
    answer: {
      en: "We keep the finances open. The court renovation (bill of quantities) came to GHS 37,250, and the community raised GHS 44,750 — about 120% of target. You can see the full breakdown, the live fundraising dashboard and the contractor invoice on the Transparency page.",
      fr: "Nous gardons les finances ouvertes. La rénovation (devis quantitatif) s'est élevée à 37 250 GHS, et la communauté a réuni 44 750 GHS — environ 120 % de l'objectif. Vous pouvez voir la ventilation complète, le tableau de bord en direct et la facture sur la page Transparence.",
    },
    links: [{ label: { en: "Transparency", fr: "Transparence" }, href: "/transparency" }],
  },
  {
    id: "donate",
    keywords: {
      en: ["support the project", "help fund", "contribute", "sponsor", "partner", "give money", "become a donor", "donate money"],
      fr: ["soutenir le projet", "aider a financer", "contribuer", "sponsor", "partenaire", "faire un don", "devenir donateur", "mecene", "m\u00e9c\u00e8ne"],
    },
    answer: {
      en: "Thank you — community support is what built this court. You can see current partners and donors, and how to get involved, on the Partners page, or reach out to the team on WhatsApp.",
      fr: "Merci — c'est le soutien de la communauté qui a construit ce terrain. Vous pouvez voir les partenaires et donateurs actuels, et comment vous impliquer, sur la page Partenaires, ou contacter l'équipe sur WhatsApp.",
    },
    links: [{ label: { en: "Partners & donors", fr: "Partenaires & donateurs" }, href: "/partners" }],
  },
  {
    id: "teams",
    keywords: {
      en: ["teams", "team", "roster", "players", "squad", "leadership", "who runs", "organisers", "organizers", "staff"],
      fr: ["equipes", "\u00e9quipes", "equipe", "\u00e9quipe", "effectif", "joueurs", "direction", "qui gere", "organisateurs", "staff"],
    },
    answer: {
      en: "You can see the teams and players, and the people who lead and organise Madina Basketball, on the Teams and Leadership pages.",
      fr: "Vous pouvez voir les équipes et les joueurs, ainsi que les personnes qui dirigent et organisent Madina Basketball, sur les pages Nos équipes et Direction.",
    },
    links: [
      { label: { en: "Our teams", fr: "Nos équipes" }, href: "/teams" },
      { label: { en: "Leadership", fr: "Direction" }, href: "/team" },
    ],
  },
  {
    id: "media",
    keywords: {
      en: ["media", "videos", "photos", "highlights", "watch", "gallery", "pictures", "footage", "games video"],
      fr: ["medias", "m\u00e9dias", "videos", "vid\u00e9os", "photos", "temps forts", "regarder", "galerie", "images", "extraits"],
    },
    answer: {
      en: "There are game highlights, launch-day photos and more on the Media page — have a look at the court in action.",
      fr: "Il y a des temps forts de matchs, des photos du jour du lancement et plus encore sur la page Médias — découvrez le terrain en action.",
    },
    links: [{ label: { en: "Media", fr: "Médias" }, href: "/media" }],
  },
  {
    id: "contact",
    keywords: {
      en: ["contact", "phone", "call", "email", "reach you", "talk to someone", "get in touch", "number"],
      fr: ["contact", "telephone", "t\u00e9l\u00e9phone", "appeler", "email", "e-mail", "joindre", "parler a quelqu'un", "numero", "num\u00e9ro"],
    },
    answer: {
      en: `The quickest way to reach the team is WhatsApp. You can also email ${CONTACT_EMAIL} or use the contact form.`,
      fr: `Le plus rapide pour joindre l'équipe est WhatsApp. Vous pouvez aussi écrire à ${CONTACT_EMAIL} ou utiliser le formulaire de contact.`,
    },
    links: [{ label: { en: "Contact", fr: "Contact" }, href: "/contact" }],
  },
  {
    id: "volunteer",
    keywords: {
      en: ["volunteer", "help out", "get involved", "coach for you", "work with", "contribute time", "referee", "join the team"],
      fr: ["benevole", "b\u00e9n\u00e9vole", "aider", "s'impliquer", "coacher", "travailler avec", "donner du temps", "arbitre", "rejoindre l'equipe"],
    },
    answer: {
      en: "We'd love the help. Players, coaches, volunteers and partners all keep Madina running — tell us how you'd like to get involved and the team will follow up.",
      fr: "Votre aide est la bienvenue. Joueurs, coachs, bénévoles et partenaires font vivre Madina — dites-nous comment vous souhaitez vous impliquer et l'équipe vous recontactera.",
    },
    links: [{ label: { en: "Get involved", fr: "S'impliquer" }, href: "/contact" }],
  },
  {
    id: "hours",
    keywords: {
      en: ["open", "opening hours", "when open", "what time", "available", "can i come", "today", "times open"],
      fr: ["ouvert", "horaires d'ouverture", "quand ouvert", "quelle heure", "disponible", "puis-je venir", "aujourd'hui", "heures"],
    },
    answer: {
      en: "The court is open to the community during unreserved hours, and bookings run across morning, late-morning, afternoon and evening slots. To be sure a slot is free before you come, check the Booking page or ask the team on WhatsApp.",
      fr: "Le terrain est ouvert à la communauté pendant les heures non réservées, et les réservations couvrent les créneaux du matin, de fin de matinée, de l'après-midi et du soir. Pour être sûr qu'un créneau est libre avant de venir, consultez la page Réserver ou demandez à l'équipe sur WhatsApp.",
    },
    links: [{ label: { en: "Book the court", fr: "Réserver le terrain" }, href: "/book" }],
  },
];

/** Quick-reply starter chips shown when the chat opens (intent ids). */
export const BOT_SUGGESTIONS = ["register", "training", "book", "location", "kids", "transparency"];

export function intentById(id: string): BotIntent | undefined {
  return BOT_INTENTS.find((i) => i.id === id);
}
