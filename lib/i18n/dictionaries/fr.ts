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

  about: {
    eyebrow: "À propos",
    heroTitle1: "Bien plus",
    heroTitle2: "qu'un terrain",
    heroSubtitle: "Un pôle de basketball communautaire ancré à Libya Quarters, Madina.",
    statPlayers: "Joueurs inscrits",

    whatEyebrow: "Ce que nous faisons",
    whatTitle: "La communauté sur le parquet",
    whatP1:
      "Madina Basketball, c'est un terrain, un programme et une communauté. Des joueurs de tous âges et de tous niveaux se retrouvent pour des matchs libres quotidiens, des séances d'entraînement structurées, des tournois compétitifs et des événements qui font sortir tout le quartier.",
    whatP2:
      "Terrain des équipes Zurak Basketball et Madina Old Gees, il est le socle du développement des jeunes, de la compétition et de tout ce qui se joue entre les deux. L'entraînement est actif et se développe chaque semaine.",
    whatP3:
      "Madina Basketball continue de faire grandir ce projet. Chaque engagement pris a été tenu.",
    whatCta: "Lire l'histoire complète",
    whatImageTag: "Libya Quarters, Accra",

    beforeTag: "Avant, 2024",
    originEyebrow: "Origine",
    originTitle: "Comment tout a commencé",
    originP1a:
      "Madina a toujours eu une communauté de basketball. Ce qui lui manquait, c'était des infrastructures. Lorsque ",
    originNames: "Shafic et Adam",
    originP1b:
      " ont vu l'état du terrain de Libya Quarters, ils ont mobilisé la communauté pour le remettre à neuf.",
    originP2a: "Grâce à une collecte de fonds transparente, ",
    originFigure: "44 750 GHS réunis par 18 donateurs",
    originP2b:
      ", à une planification professionnelle et à un suivi communautaire, le terrain a été rénové et officiellement inauguré en juin 2025.",

    impactEyebrow: "Impact",
    impactTitle: "Pourquoi le basketball compte",
    impact1Label: "Développement des jeunes",
    impact1Text:
      "Le basketball aiguise la discipline, l'esprit d'équipe et la résilience. Il offre aux jeunes joueurs un terrain de compétition pour grandir.",
    impact2Label: "Ouvert à tous",
    impact2Text:
      "Le terrain est pour tout le monde : filles, garçons, débutants, vétérans. Aucune barrière, aucune sélection.",
    impact3Label: "Rassemblement",
    impact3Text:
      "Le terrain fait sortir les gens. Les voisins se rencontrent, les rivaux deviennent coéquipiers et la communauté se renforce.",
    impact4Label: "Jeu structuré",
    impact4Text:
      "Un terrain entretenu et bien géré offre aux jeunes un cadre structuré pour progresser, sur le terrain comme en dehors.",

    valuesEyebrow: "Fondation",
    valuesTitle: "Nos valeurs",
    value1Title: "Transparence",
    value1Text:
      "Chaque étape, chaque décision, chaque cedi est documenté et partagé. La confiance se bâtit par la transparence.",
    value2Title: "Appropriation",
    value2Text:
      "C'est le terrain de la communauté. Construit, entretenu et apprécié par les habitants de Madina.",
    value3Title: "Accès",
    value3Text: "Aucune barrière, aucune exclusion. Le terrain est ouvert à tous.",
  },

  court: {
    badgeActive: "Terrain actif",
    heroTitle1: "Le",
    heroTitle2: "Terrain",
    heroSubtitle: "Rénové, tracé professionnellement et activement utilisé pour jouer. Libya Quarters, Madina.",
    statusTitle: "État du terrain : actif",
    statusText:
      "Entièrement opérationnel et prêt à jouer. Rénové avec un traitement de surface adapté, des tracés, des cercles et toutes les infrastructures nécessaires aux matchs et événements réguliers.",
    bookNow: "Réserver",
    transformEyebrow: "Transformation",
    transformTitle: "Avant / Après",
    transformHint: "Faites glisser la poignée pour voir ce que la communauté a construit.",
    galleryEyebrow: "Galerie",
    galleryTitle: "L'installation",
    facilitiesEyebrow: "Installations",
    facilitiesTitle: "Caractéristiques du terrain",
    features: [
      { title: "Terrain fonctionnel", text: "Un terrain entièrement jouable avec ses tracés : ligne à trois points, ligne des lancers francs et raquette. Il n'atteint pas les dimensions standard complètes de la FIBA, mais reste tout à fait fonctionnel pour les matchs. Le passer aux dimensions complètes est un objectif clé." },
      { title: "Cercles de qualité", text: "Des cercles de niveau professionnel installés à hauteur réglementaire aux deux extrémités." },
      { title: "Surface rénovée", text: "Resurfacée et prête à jouer. Bonne adhérence, bon rebond et zones aux couleurs codées." },
      { title: "Tracés nets", text: "Des tracés professionnels fraîchement peints après la rénovation." },
      { title: "Ouvert à tous", text: "Accessible aux joueurs de tous âges et de tous niveaux. Ouvert à tout le quartier." },
      { title: "Entretenu", text: "Un entretien régulier maintient le terrain en excellent état pour un usage continu et les événements." },
    ],
    findEyebrow: "Nous trouver",
    locationTitle: "Emplacement",
    addressTitle: "Adresse",
    addressLine1: "Libya Quarters, Madina",
    addressLine2: "Accra, Ghana",
    addressDesc:
      "Situé au cœur de Libya Quarters, facilement accessible à la communauté de Madina et aux environs.",
    hours: "Ouvert toute la semaine. Réservez à l'avance pour les séances organisées.",
    rulesEyebrow: "Règlement",
    rulesTitle: "Règles du terrain",
    rules: [
      "Respectez le terrain et les autres joueurs. Gardez une ambiance positive et inclusive.",
      "Réservez à l'avance pour les matchs organisés, les entraînements ou les événements.",
      "Les matchs libres sont bienvenus en dehors des heures réservées, selon l'ordre d'arrivée.",
      "Gardez le terrain propre. Jetez vos déchets correctement et signalez tout problème.",
      "Portez des chaussures et un équipement adaptés.",
      "Les écoles et les équipes doivent nous contacter pour des réservations particulières.",
    ],
    ctaTitle: "Prêt à jouer ?",
    ctaText: "Réservez le terrain pour votre match, votre entraînement ou votre événement. Les matchs libres sont les bienvenus.",
    ctaBook: "Réserver le terrain",
    ctaContact: "Nous contacter",
  },

  training: {
    badgeActive: "Entraînement actif",
    weeklyBadge: "Séances hebdomadaires actives",
    heroTitle1: "Entraînement &",
    heroTitle2: "Programmes",
    heroSubtitle: "Des séances chaque semaine. Tous niveaux bienvenus. Bâtir des joueurs et une communauté sur le même terrain.",
    minisEyebrow: "Pour les parents · De 5 à 12 ans",
    minisTitle: "Madina Minis",
    minisText:
      "Notre programme enfants. Des séances encadrées regroupées par âge, où les enfants apprennent le jeu de jambes, le dribble, la passe et le tir à travers des jeux, et où ils acquièrent le respect et l'esprit d'équipe au passage.",
    minisCta: "Voir le programme et inscrire",
    minisPriceUnit: " / mois",
    minisPriceSub: "par enfant · 2 ou 3 séances par semaine",
    minisFree: "Première séance gratuite. Vous payez ensuite, si votre enfant aime.",
    weeklyEyebrow: "Entraînement hebdomadaire",
    weeklyTitle: "Les séances ont commencé",
    weeklyText:
      "L'entraînement bat son plein. Des séances hebdomadaires régulières développent le talent, forgent le caractère et font grandir la communauté Madina Basketball. Ouvert à tous les âges et tous les niveaux.",
    scheduleTitle: "Horaires",
    scheduleText:
      "Séances hebdomadaires à jours fixes. Consultez les réseaux sociaux ou contactez-nous pour le planning actuel.",
    whoTitle: "Qui peut participer",
    whoText: "Ouvert à tous les membres de la communauté. Débutants bienvenus. Aucune expérience requise.",
    registerCta: "S'inscrire pour participer",
    focusEyebrow: "Ce que nous développons",
    focusTitle: "Axes du programme",
    focus: [
      { title: "Développement des jeunes", text: "Faire progresser les jeunes joueurs par un entraînement structuré, le mentorat et la responsabilisation." },
      { title: "Ouvert à tous", text: "Filles, garçons, débutants, joueurs expérimentés. Aucune sélection, aucune barrière." },
      { title: "Vraies connexions", text: "Les séances d'entraînement bâtissent bien plus que le talent. Elles créent des amitiés durables." },
      { title: "Développement technique", text: "Des programmes progressifs qui mènent les joueurs des fondamentaux jusqu'au jeu compétitif." },
      { title: "Caractère", text: "Discipline, respect, esprit d'équipe, résilience. Des valeurs qui comptent aussi en dehors du terrain." },
      { title: "Séances régulières", text: "L'entraînement hebdomadaire garde les joueurs affûtés, engagés et en progression." },
    ],
    calendarEyebrow: "Calendrier",
    eventsTitle: "Événements annuels",
    events: [
      { title: "Eid Games", text: "Tournoi annuel organisé pendant les célébrations de l'Aïd. Matchs compétitifs, rassemblement communautaire et célébration culturelle réunis.", sub: "Le basketball rencontre la culture." },
      { title: "Night of Legends", text: "Chaque 27 décembre, les Madina Old Gees affrontent une équipe communautaire invitée lors de matchs compétitifs, suivis d'un festin communautaire.", sub: "Vétérans, rivalités, communauté." },
      { title: "Community Tournaments", text: "Des tournois réguliers offrant aux joueurs de tous niveaux un cadre compétitif structuré et un objectif à atteindre.", sub: "Jeu compétitif. Esprit communautaire." },
    ],
    staffEyebrow: "Équipe",
    coachingTitle: "Encadrement",
    coachingP1:
      "Nos programmes d'entraînement sont menés par des coachs bénévoles passionnés de basketball et attachés à la communauté. Ils donnent de leur temps pour aider les joueurs à progresser, et cela se voit.",
    coachingP2:
      "Nous recherchons toujours de nouveaux coachs. Si vous avez de l'expérience en basketball et souhaitez vous investir, contactez-nous.",
    coachingCta: "Se renseigner sur l'encadrement",
    ctaTitle: "Rejoignez nos programmes",
    ctaText: "Débutant ou vétéran, il y a une place pour vous dans nos programmes d'entraînement.",
    ctaRegister: "S'inscrire pour jouer",
    ctaInfo: "Plus d'informations",
  },

  kids: {
    heroBadge: "De {min} à {max} ans · Inscriptions ouvertes",
    heroTitle1: "Madina",
    heroTitle2: "Minis",
    heroSubtitle:
      "Du basketball encadré pour les enfants de Libya Quarters et de Madina. Votre enfant apprend à se déplacer, dribbler, passer et tirer, et rentre à la maison meilleur coéquipier.",
    ctaEnrol: "Inscrire votre enfant",
    ctaLearn: "Ce qu'ils apprennent",
    planLabel: "La formule",
    planPriceUnit: " / mois",
    planPer: "par enfant",
    planItems: [
      "2 ou 3 séances encadrées chaque semaine",
      "Environ une heure chacune, après l'école ou le week-end",
      "Ballons et matériel fournis",
      "Première séance gratuite, vous payez ensuite",
      "Bilan de progression mensuel pour les parents",
    ],
    learnEyebrow: "Ce que votre enfant apprend",
    learnTitle: "Des compétences pour le terrain, et en dehors",
    learnSubtitle:
      "Chaque mois a une compétence phare. Les enfants la travaillent en jeux, l'utilisent en match et montrent aux parents ce qu'ils ont appris.",
    skills: [
      { title: "Bien bouger", text: "Courir, s'arrêter, sauter et atterrir en sécurité. L'équilibre et la coordination d'abord, le reste se construit dessus." },
      { title: "Maîtriser le ballon", text: "Dribbler des deux mains, tête haute. D'abord immobile, puis en marchant, puis en courant et en changeant de direction." },
      { title: "Passer et attraper", text: "Passes à deux mains et à terre, appeler par le prénom, attraper avec des mains souples. Comprendre que c'est l'équipe qui marque, pas un seul joueur." },
      { title: "Tirer avec une bonne technique", text: "Équilibre, coude, prolongement. Près du panier avec un ballon à la bonne taille, pour que chaque enfant marque tôt et souvent." },
      { title: "Jouer le jeu", text: "Des matchs à effectif réduit, à 2 ou 3, pour que tout le monde touche le ballon. Règles simples, chacun son tour, défense loyale." },
      { title: "Grandir comme personne", text: "Écouter, respecter, réessayer après un échec, encourager ses coéquipiers. Chaque séance se termine par une valeur à emporter chez soi." },
    ],
    stagesEyebrow: "Regroupés par âge",
    stagesTitle: "Trois niveaux",
    stages: [
      { label: "De {min} à 7 ans", name: "Rookies", text: "Le plaisir d'abord. Mouvement, équilibre et prise en main du ballon à travers des jeux. Beaucoup d'encouragements, des consignes courtes." },
      { label: "De 8 à 10 ans", name: "Juniors", text: "Les vrais fondamentaux. Dribble des deux mains, passes en mouvement, bonne technique de tir et premières règles du jeu." },
      { label: "De 11 à {max} ans", name: "Seniors", text: "Mettre le tout ensemble. Jeu d'équipe simple, postes, défense et matchs amicaux contre d'autres groupes." },
    ],
    sessionEyebrow: "Une séance type",
    sessionTitle: "Une heure, toujours en mouvement",
    session: [
      { time: "10 min", title: "Jeux d'échauffement", text: "Chat, relais et jeux de mouvement qui réveillent le corps sans donner l'impression d'un exercice." },
      { time: "20 min", title: "Ateliers techniques", text: "De petits groupes tournent sur deux ou trois ateliers autour de la compétence de la semaine." },
      { time: "20 min", title: "Jeu", text: "Des matchs à effectif réduit où les enfants utilisent tout de suite la nouvelle compétence." },
      { time: "10 min", title: "Retour au calme et regroupement", text: "Étirements, eau, un mot pour l'effort, et la valeur du jour." },
    ],
    promiseTitle: "Notre promesse aux parents",
    promises: [
      "Des coachs formés, et jamais un adulte seul avec un enfant",
      "De petits groupes, environ un coach pour 8 à 10 enfants",
      "Des pauses d'eau à chaque séance, et de l'ombre les jours de chaleur",
      "Premiers secours sur le terrain, et un appel en cas de problème",
      "Les enfants ne repartent qu'avec vous ou un adulte que vous avez désigné",
      "Aucune photo de votre enfant sans votre accord",
    ],
    promiseNote:
      "En inscrivant votre enfant, vous confirmez être son parent ou tuteur et acceptez qu'il participe. Le basketball est un sport physique et de petits coups arrivent. Les coachs prodiguent les premiers secours de base et vous appellent, vous ou votre contact d'urgence, immédiatement si quelque chose de plus grave survient.",
    enrolEyebrow: "Pour les parents et tuteurs",
    enrolTitle: "Inscrire votre enfant",
    enrolSubtitle:
      "Remplissez ce formulaire une seule fois pour tous vos enfants. Un coach vous appellera sous deux jours pour fixer la première séance gratuite.",
    shareLabel: "Vous connaissez un autre parent ?",
    shareHeading: "Partager Madina Minis",
    faqEyebrow: "Questions",
    faqTitle: "Les parents demandent",
    faq: [
      { q: "Mon enfant n'a jamais joué. Est-ce un problème ?", a: "Non. La plupart de nos plus jeunes joueurs partent de zéro. Les groupes sont formés par âge et par niveau, personne n'est laissé de côté." },
      { q: "Que doivent-ils apporter ?", a: "Une tenue de sport, des baskets ou des chaussures en toile (pas de claquettes), et une gourde remplie avec leur prénom dessus. Nous fournissons les ballons." },
      { q: "Est-ce réservé aux garçons ?", a: "Non. Filles et garçons s'entraînent ensemble à cet âge, et nous accueillons activement les filles." },
      { q: "Que couvre la cotisation ?", a: "GHS {fee} par enfant et par mois couvrent 2 ou 3 séances encadrées chaque semaine. Elle finance les coachs, les ballons, les plots et l'entretien du terrain." },
      { q: "Et s'il pleut ou qu'une séance est annulée ?", a: "Nous prévenons les parents sur WhatsApp le plus tôt possible. Les séances que nous annulons sont rattrapées plus tard dans le mois." },
      { q: "Comment voir la progression de mon enfant ?", a: "Les coachs donnent aux parents un court bilan de progression à la fin de chaque mois, et vous êtes toujours les bienvenus pour regarder." },
    ],
    faqMorePrefix: "Une autre question ? ",
    faqWhatsapp: "Écrivez-nous sur WhatsApp",
    faqOr: " ou ",
    faqSend: "envoyez un message",
  },
};

export default fr;
