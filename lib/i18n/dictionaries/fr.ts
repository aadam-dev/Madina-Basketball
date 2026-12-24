/**
 * French message catalogue. Mirrors `en.ts` exactly (TypeScript enforces the
 * shape via `Messages`). Brand/team/place names are left as-is on purpose.
 */

import type { Messages } from "./en";

const fr: Messages = {
  common: {
    dateLocale: "fr-FR",
    readMore: "En savoir plus",
    learnMore: "En savoir plus",
    loading: "Chargement...",
    comingSoon: "Bientôt disponible",
  },

  eventCard: {
    upcoming: "À venir",
    register: "S'inscrire",
  },

  nav: {
    about: "À propos",
    court: "Le terrain",
    leadership: "Direction",
    teams: "Nos équipes",
    training: "Entraînement",
    kids: "Enfants",
    media: "Médias",
    partners: "Partenaires",
    play: "Jouer",
    tools: "Outils",
    contact: "Contact",
    register: "S'inscrire",
    registerToPlay: "S'inscrire pour jouer",
    contactUs: "Nous contacter",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    tagline: "Libya Quarters · Accra",
    mobileFooter: "Libya Quarters · Madina · Accra, Ghana",
  },

  language: {
    label: "Langue",
    english: "English",
    french: "Français",
    switchTo: "Passer en {lang}",
  },

  floating: {
    whatsapp: "Contacter sur WhatsApp",
    backToTop: "Retour en haut",
  },

  offline: {
    online: "En ligne",
    offline: "Hors ligne",
    syncing: "Synchronisation...",
    itemsToSync: "{count} élément(s) à synchroniser",
    syncNow: "Synchroniser",
  },

  footer: {
    tagline:
      "Un terrain de basketball construit par la communauté à Madina, Accra. Bâti par les habitants. Géré par les habitants.",
    sectionCourt: "Le terrain",
    sectionInvolved: "S'impliquer",
    sectionFind: "Nous trouver",
    whatsappUs: "Écrivez-nous sur WhatsApp",
    registerToPlay: "S'inscrire pour jouer",
    copyright: "Madina Basketball. Construit par la communauté, transparence avant tout.",
    privacy: "Confidentialité",
    terms: "Conditions",
    by: "par",
  },

  footerLinks: {
    about: "À propos",
    court: "Le terrain",
    journey: "Notre parcours",
    training: "Entraînement",
    teams: "Nos équipes",
    media: "Médias",
    join: "Rejoindre le terrain",
    register: "S'inscrire pour jouer",
    kids: "Entraînement enfants",
    play: "Jouer au jeu du terrain",
    book: "Réserver le terrain",
    partners: "Partenaires et sponsors",
    support: "Soutenir le terrain",
    transparency: "Transparence",
    contact: "Nous contacter",
  },

  home: {
    badgeActive: "Terrain actif",
    badgeEst: "Depuis juin 2025",
    badgeLocation: "Libya Quarters, Madina",
    heroSubtitle:
      "Construit par la communauté. Géré par la communauté. Le terrain de basketball phare de Libya Quarters — berceau des matchs libres, des entraînements et des grandes rivalités de tournoi.",
    ctaRegister: "S'inscrire pour jouer",
    ctaJourney: "Notre parcours",
    heroLocation: "Libya Quarters, Madina, Accra, Ghana",
    scroll: "Défiler",

    tickerPickup: "Matchs libres",
    tickerTraining: "Séances d'entraînement",
    tickerTournament: "Soirées de tournoi",
    tickerCommunity: "Bâti par la communauté",

    statsPlayers: "Joueurs actifs",
    statsPlayersSub: "et en hausse",
    statsRaised: "Fonds communautaires",
    statsRaisedSub: "100 % transparent",
    statsEvents: "Événements organisés",
    statsEventsSub: "depuis juin 2025",

    kidsBadge: "Nouveau · De 5 à 12 ans",
    kidsTitle: "Entraînement enfants Madina Minis",
    kidsDesc:
      "2 ou 3 séances encadrées par semaine pour 200 GHS par mois. Première séance gratuite. Les parents inscrivent leur enfant en ligne en trois minutes.",
    kidsCta: "Inscrire votre enfant",

    highlightsEyebrow: "Sur le terrain",
    highlightsTitle: "Résumé des temps forts",
    highlightsGallery: "Galerie complète",

    featuredEyebrow: "Événement à la une",
    featuredTitle: "À ne pas manquer",
    featuredUpcoming: "À venir",

    upcomingEyebrow: "Notez la date",
    upcomingTitle: "Événements à venir",

    toolsEyebrow: "Conçu pour le terrain",
    toolsTitle: "Outils de match",
    toolsAll: "Tous les outils",
    toolsOpen: "Ouvrir l'outil",
    toolScoreboard: "Tableau de score en direct",
    toolScoreboardDesc: "Suivi des scores en temps réel : mode Simple, Statistiques joueurs ou Gestion complète.",
    toolTeamSheet: "Feuille d'équipe",
    toolTeamSheetDesc: "Composez des effectifs professionnels et exportez-les en PDF avant chaque match.",
    toolStatsSheet: "Feuille de statistiques",
    toolStatsSheetDesc: "Générez des feuilles de stats imprimables, pré-remplies à partir de votre effectif.",

    storyEyebrow: "Notre mission",
    storyTitle: "Le basketball pour tous",
    storyP1:
      "Madina Basketball propose chaque jour des matchs libres, un entraînement structuré et des tournois compétitifs. Ouvert à tous les niveaux, à tous les âges.",
    storyP2:
      "Terrain des équipes Zurak Basketball et Madina Old Gees. Bâti par 18 donateurs, géré en toute transparence.",
    storyStat1: "150+ joueurs inscrits",
    storyStat2: "2 équipes en compétition",
    storyStat3: "100 % construit et financé par la communauté",
    storyCta: "Lire notre histoire complète",
    storyBadgeYear: "Actif et en pleine croissance",

    involvedEyebrow: "Rejoignez-nous",
    involvedTitle: "S'impliquer",
    involvedRegisterTitle: "S'inscrire pour jouer",
    involvedRegisterDesc:
      "Rejoignez plus de 150 joueurs. Inscrivez-vous aux matchs libres, aux entraînements et aux tournois communautaires.",
    involvedRegisterCta: "S'inscrire maintenant",
    involvedBookTitle: "Réserver le terrain",
    involvedBookDesc: "Réservez le terrain pour votre équipe, votre école ou votre événement pendant les heures d'ouverture.",
    involvedBookCta: "Réserver",
    involvedStoryTitle: "Notre histoire",
    involvedStoryDesc: "Découvrez comment 18 donateurs ont réuni 44 750 GHS pour construire ce terrain de zéro.",
    involvedStoryCta: "Lire le parcours",

    finalTitle: "Prêt à jouer ?",
    finalSubtitle: "Le terrain est ouvert. La communauté est là. Venez vivre quelque chose de vrai.",
    finalVisit: "Visiter le terrain",
    finalJoin: "Rejoindre",
  },
};

export default fr;
