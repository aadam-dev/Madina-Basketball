/**
 * English message catalogue — the source of truth for all static UI copy.
 *
 * `fr.ts` mirrors this shape exactly (TypeScript enforces it). Brand names
 * ("Madina Basketball", team names, place names) are intentionally left
 * untranslated. Admin-authored database content (announcements, events, bios)
 * is NOT in here — it renders in whatever language it was written.
 */

const en = {
  common: {
    /** BCP-47 tag for Intl date/number formatting. */
    dateLocale: "en-GB",
    readMore: "Read more",
    learnMore: "Learn more",
    loading: "Loading...",
    comingSoon: "Coming soon",
  },

  eventCard: {
    upcoming: "Upcoming",
    register: "Register",
  },

  nav: {
    about: "About",
    court: "The Court",
    leadership: "Leadership",
    teams: "Our Teams",
    training: "Training",
    kids: "Kids",
    media: "Media",
    partners: "Partners",
    play: "Play",
    tools: "Tools",
    contact: "Contact",
    register: "Register",
    registerToPlay: "Register to Play",
    contactUs: "Contact Us",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    tagline: "Libya Quarters · Accra",
    mobileFooter: "Libya Quarters · Madina · Accra, Ghana",
  },

  language: {
    label: "Language",
    english: "English",
    french: "Français",
    switchTo: "Switch to {lang}",
  },

  floating: {
    whatsapp: "Contact on WhatsApp",
    backToTop: "Back to top",
  },

  offline: {
    online: "Online",
    offline: "Offline",
    syncing: "Syncing...",
    itemsToSync: "{count} item(s) to sync",
    syncNow: "Sync now",
  },

  footer: {
    tagline: "A community-built basketball court in Madina, Accra. Built by the people. Run by the people.",
    sectionCourt: "The Court",
    sectionInvolved: "Get Involved",
    sectionFind: "Find Us",
    whatsappUs: "WhatsApp Us",
    registerToPlay: "Register to Play",
    copyright: "Madina Basketball. Community-built and transparency-first.",
    privacy: "Privacy",
    terms: "Terms",
    by: "by",
  },

  footerLinks: {
    about: "About",
    court: "The Court",
    journey: "Our Journey",
    training: "Training",
    teams: "Our Teams",
    media: "Media",
    join: "Join the Court",
    register: "Register to Play",
    kids: "Kids Training",
    play: "Play the Court Game",
    book: "Book the Court",
    partners: "Partners & Sponsors",
    support: "Support the Court",
    transparency: "Transparency",
    contact: "Contact Us",
  },

  home: {
    badgeActive: "Court Active",
    badgeEst: "Est. June 2025",
    badgeLocation: "Libya Quarters, Madina",
    heroSubtitle:
      "Community-built. Community-run. Libya Quarters' premier basketball court — home to pick-up games, training, and tournament rivalries.",
    ctaRegister: "Register to Play",
    ctaJourney: "Our Journey",
    heroLocation: "Libya Quarters, Madina, Accra, Ghana",
    scroll: "Scroll",

    tickerPickup: "Pick-Up Games",
    tickerTraining: "Training Sessions",
    tickerTournament: "Tournament Nights",
    tickerCommunity: "Community-Built",

    statsPlayers: "Active Players",
    statsPlayersSub: "and growing",
    statsRaised: "Community Raised",
    statsRaisedSub: "100% transparent",
    statsEvents: "Events Hosted",
    statsEventsSub: "since June 2025",

    kidsBadge: "New · Ages 5 to 12",
    kidsTitle: "Madina Minis kids training",
    kidsDesc:
      "2 or 3 coached sessions a week for GHS 200 a month. First session free. Parents enrol online in three minutes.",
    kidsCta: "Enrol your child",

    highlightsEyebrow: "On the Court",
    highlightsTitle: "Highlights Reel",
    highlightsGallery: "Full Gallery",

    featuredEyebrow: "Featured Event",
    featuredTitle: "Don't Miss It",
    featuredUpcoming: "Upcoming",

    upcomingEyebrow: "Mark Your Calendar",
    upcomingTitle: "Upcoming Events",

    toolsEyebrow: "Built for the Court",
    toolsTitle: "Game Tools",
    toolsAll: "All Tools",
    toolsOpen: "Open Tool",
    toolScoreboard: "Live Scoreboard",
    toolScoreboardDesc: "Real-time score tracking: Basic, Player Stats, or Full Management mode.",
    toolTeamSheet: "Team Sheet",
    toolTeamSheetDesc: "Build professional rosters and export to PDF before any game.",
    toolStatsSheet: "Stats Sheet",
    toolStatsSheetDesc: "Generate printable stat sheets, pre-filled from your team roster.",

    storyEyebrow: "Our Mission",
    storyTitle: "Basketball for Everyone",
    storyP1:
      "Madina Basketball runs daily pick-up games, structured training, and competitive tournaments. Open to every level, every age.",
    storyP2:
      "Home to Zurak Basketball and Madina Old Gees. Built by 18 donors, run with full transparency.",
    storyStat1: "150+ Registered Players",
    storyStat2: "2 Active Competing Teams",
    storyStat3: "100% Community-Built & Funded",
    storyCta: "Read Our Full Story",
    storyBadgeYear: "Active & Growing",

    involvedEyebrow: "Join Us",
    involvedTitle: "Get Involved",
    involvedRegisterTitle: "Register to Play",
    involvedRegisterDesc:
      "Join 150+ players. Sign up for pick-up games, training sessions, and community tournaments.",
    involvedRegisterCta: "Register Now",
    involvedBookTitle: "Book the Court",
    involvedBookDesc: "Reserve the court for your team, school, or event during operating hours.",
    involvedBookCta: "Book Now",
    involvedStoryTitle: "Our Story",
    involvedStoryDesc: "See how 18 donors raised GHS 44,750 to build this court from the ground up.",
    involvedStoryCta: "Read Journey",

    finalTitle: "Ready to Ball?",
    finalSubtitle: "The court is open. The community is here. Come be part of something real.",
    finalVisit: "Visit the Court",
    finalJoin: "Join Now",
  },
};

export default en;
export type Messages = typeof en;
