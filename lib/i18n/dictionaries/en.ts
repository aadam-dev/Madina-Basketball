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

  about: {
    eyebrow: "About Us",
    heroTitle1: "More Than",
    heroTitle2: "A Court",
    heroSubtitle: "A community basketball hub rooted in Libya Quarters, Madina.",
    statPlayers: "Players Registered",

    whatEyebrow: "What We Do",
    whatTitle: "Community on the hardwood",
    whatP1:
      "Madina Basketball is a court, a programme, and a community. Players of all ages and skill levels come together for daily pick-up games, structured training sessions, competitive tournaments, and events that bring the neighbourhood out.",
    whatP2:
      "Home to Zurak Basketball and Madina Old Gees, the court is the foundation for youth development, competitive play, and everything in between. Training is active and growing every week.",
    whatP3: "Madina Basketball continues to expand this work. Every commitment made has been fulfilled.",
    whatCta: "Read the full story",
    whatImageTag: "Libya Quarters, Accra",

    beforeTag: "Before, 2024",
    originEyebrow: "Origin",
    originTitle: "How it started",
    originP1a:
      "Madina has always had a basketball community. What it lacked was infrastructure. When ",
    originNames: "Shafic and Adam",
    originP1b: " saw the state of the Libya Quarters court, they mobilised the community to fix it.",
    originP2a: "Through transparent fundraising, ",
    originFigure: "GHS 44,750 from 18 donors",
    originP2b:
      ", professional planning, and community oversight, the court was renovated and officially launched in June 2025.",

    impactEyebrow: "Impact",
    impactTitle: "Why Basketball Matters",
    impact1Label: "Youth Development",
    impact1Text:
      "Basketball sharpens discipline, teamwork, and resilience. It gives young players a competitive arena to grow in.",
    impact2Label: "Open to All",
    impact2Text: "The court is for everyone: girls, boys, beginners, veterans. No barriers, no tryouts.",
    impact3Label: "Togetherness",
    impact3Text:
      "The court draws people out. Neighbours meet, rivals become teammates, and the community gets stronger.",
    impact4Label: "Structured Play",
    impact4Text:
      "A maintained, well-run court gives youth a structured environment to develop on and off the court.",

    valuesEyebrow: "Foundation",
    valuesTitle: "Our Values",
    value1Title: "Transparency",
    value1Text:
      "Every step, every decision, every cedi is documented and shared. Trust is built through openness.",
    value2Title: "Ownership",
    value2Text: "This is the community's court. Built, maintained, and enjoyed by the people of Madina.",
    value3Title: "Access",
    value3Text: "No barriers, no exclusions. The court is open to all.",
  },

  court: {
    badgeActive: "Court Active",
    heroTitle1: "The",
    heroTitle2: "Court",
    heroSubtitle: "Renovated, professionally marked, and actively used for play. Libya Quarters, Madina.",
    statusTitle: "Court Status: Active",
    statusText:
      "Fully operational and ready for play. Renovated with proper surface treatment, markings, rims, and all infrastructure needed for regular games and events.",
    bookNow: "Book Now",
    transformEyebrow: "Transformation",
    transformTitle: "Then vs Now",
    transformHint: "Drag the handle to see what the community built.",
    galleryEyebrow: "Gallery",
    galleryTitle: "The Facility",
    facilitiesEyebrow: "Facilities",
    facilitiesTitle: "Court Features",
    features: [
      { title: "Functional Court", text: "A fully playable court with markings: three-point line, free-throw line, and key. Falls short of FIBA full-standard dimensions but is very much functional for games. Upgrading to full size is a key goal." },
      { title: "Quality Rims", text: "Professional-grade basketball rims installed at regulation height on both ends." },
      { title: "Renovated Surface", text: "Resurfaced and ready for play. Proper grip, bounce, and colour-coded zones." },
      { title: "Clear Markings", text: "Professional court markings freshly painted after renovation." },
      { title: "Open to All", text: "Accessible to players of all ages and levels. Open to the whole neighbourhood." },
      { title: "Maintained", text: "Regular maintenance keeps the court in excellent condition for ongoing use and events." },
    ],
    findEyebrow: "Find Us",
    locationTitle: "Location",
    addressTitle: "Address",
    addressLine1: "Libya Quarters, Madina",
    addressLine2: "Accra, Ghana",
    addressDesc:
      "Located in the heart of Libya Quarters, easily accessible to the Madina community and surrounding areas.",
    hours: "Open throughout the week. Book ahead for organised sessions.",
    rulesEyebrow: "Guidelines",
    rulesTitle: "Court Rules",
    rules: [
      "Respect the court and other players. Keep the environment positive and inclusive.",
      "Book in advance for organised games, training sessions, or events.",
      "Pick-up games are welcome during non-booked hours on a first-come, first-served basis.",
      "Keep the court clean. Dispose of trash properly and report any issues.",
      "Use appropriate footwear and equipment.",
      "Schools and teams should contact us for special booking arrangements.",
    ],
    ctaTitle: "Ready to play?",
    ctaText: "Book the court for your game, training session, or event. Walk-ins welcome for pick-up.",
    ctaBook: "Book the Court",
    ctaContact: "Contact Us",
  },

  training: {
    badgeActive: "Training Active",
    weeklyBadge: "Weekly Sessions Active",
    heroTitle1: "Training &",
    heroTitle2: "Programs",
    heroSubtitle: "Weekly sessions. All levels welcome. Building players and community on the same court.",
    minisEyebrow: "For parents · Ages 5 to 12",
    minisTitle: "Madina Minis",
    minisText:
      "Our kids programme. Coached sessions grouped by age, where children learn footwork, dribbling, passing and shooting through games, and pick up respect and teamwork on the way.",
    minisCta: "See the programme and enrol",
    minisPriceUnit: " / month",
    minisPriceSub: "per child · 2 or 3 sessions a week",
    minisFree: "First session free. Pay after, if your child enjoys it.",
    weeklyEyebrow: "Weekly Training",
    weeklyTitle: "Sessions Now Running",
    weeklyText:
      "Training is in full action. Regular weekly sessions develop skill, build character, and grow the Madina Basketball community. Open to all ages and levels.",
    scheduleTitle: "Schedule",
    scheduleText:
      "Weekly sessions on scheduled days. Check social media or contact us for the current timetable.",
    whoTitle: "Who Can Join",
    whoText: "Open to all community members. Beginners welcome. No prior experience required.",
    registerCta: "Register to Join",
    focusEyebrow: "What We Develop",
    focusTitle: "Programme Focus",
    focus: [
      { title: "Youth Development", text: "Developing young players through structured training, mentorship, and accountability." },
      { title: "Open to All", text: "Girls, boys, beginners, experienced players. No tryouts, no barriers." },
      { title: "Real Connections", text: "Training sessions build more than skill. They build friendships that last." },
      { title: "Skill Development", text: "Progressive programmes moving players from fundamentals through to competitive play." },
      { title: "Character", text: "Discipline, respect, teamwork, resilience. Values that live off the court too." },
      { title: "Consistent Sessions", text: "Weekly training keeps players sharp, engaged, and improving over time." },
    ],
    calendarEyebrow: "Calendar",
    eventsTitle: "Annual Events",
    events: [
      { title: "Eid Games", text: "Annual tournament held during Eid celebrations. Competitive games, community gathering, and cultural celebration combined.", sub: "Basketball meets culture." },
      { title: "Night of Legends", text: "Every December 27th, the Madina Old Gees take on a visiting community team in competitive games followed by a community feast.", sub: "Veterans, rivalries, community." },
      { title: "Community Tournaments", text: "Regular tournaments giving players of all levels a structured competitive environment and something to play towards.", sub: "Competitive play. Community spirit." },
    ],
    staffEyebrow: "Staff",
    coachingTitle: "Coaching",
    coachingP1:
      "Our training programmes are run by volunteer coaches who care about basketball and the community. They give their time to help players improve, and it shows.",
    coachingP2:
      "We are always looking for additional coaches. If you have basketball experience and want to give back, get in touch.",
    coachingCta: "Enquire About Coaching",
    ctaTitle: "Join Our Programmes",
    ctaText: "Beginner or veteran, there is a place for you in our training programmes.",
    ctaRegister: "Register to Play",
    ctaInfo: "Get More Info",
  },

  kids: {
    heroBadge: "Ages {min} to {max} · Enrolling now",
    heroTitle1: "Madina",
    heroTitle2: "Minis",
    heroSubtitle:
      "Coached basketball for children in Libya Quarters and Madina. Your child learns to move, dribble, pass and shoot, and comes home a better teammate.",
    ctaEnrol: "Enrol your child",
    ctaLearn: "What they learn",
    planLabel: "The plan",
    planPriceUnit: " / month",
    planPer: "per child",
    planItems: [
      "2 or 3 coached sessions every week",
      "About an hour each, after school or weekends",
      "Balls and equipment provided",
      "First session free, pay after",
      "Monthly progress update for parents",
    ],
    learnEyebrow: "What your child learns",
    learnTitle: "Skills for the court, and off it",
    learnSubtitle:
      "Every month has a focus skill. Kids practise it in games, use it in play, and show parents what they learned.",
    skills: [
      { title: "Move well", text: "Running, stopping, jumping and landing safely. Balance and coordination come first, the rest is built on them." },
      { title: "Handle the ball", text: "Dribbling with both hands, eyes up. Starting still, then walking, then running and changing direction." },
      { title: "Pass and catch", text: "Chest and bounce passes, calling names, catching with soft hands. Learning that the team scores, not one player." },
      { title: "Shoot with good form", text: "Balance, elbow, follow-through. Close to the basket with the right-size ball, so every child scores early and often." },
      { title: "Play the game", text: "Small-sided games of 2 or 3 a side, so everyone touches the ball. Simple rules, taking turns, defending fairly." },
      { title: "Grow as a person", text: "Listening, respect, trying again after a miss, encouraging teammates. Every session ends with one value to take home." },
    ],
    stagesEyebrow: "Grouped by age",
    stagesTitle: "Three stages",
    stages: [
      { label: "Ages {min}–7", name: "Rookies", text: "Fun first. Movement, balance and getting comfortable with the ball through games. Lots of praise, short instructions." },
      { label: "Ages 8–10", name: "Juniors", text: "Real fundamentals. Both-hand dribbling, passing on the move, proper shooting form and first rules of the game." },
      { label: "Ages 11–{max}", name: "Seniors", text: "Putting it together. Simple team play, positions, defence and friendly games against other groups." },
    ],
    sessionEyebrow: "A typical session",
    sessionTitle: "One hour, always moving",
    session: [
      { time: "10 min", title: "Warm-up games", text: "Tag, relays and movement games that wake the body up without feeling like drills." },
      { time: "20 min", title: "Skill stations", text: "Small groups rotate through two or three stations on the skill of the week." },
      { time: "20 min", title: "Play", text: "Small-sided games where kids use the new skill straight away." },
      { time: "10 min", title: "Cool down and huddle", text: "Stretching, water, a shout-out for effort, and the value of the day." },
    ],
    promiseTitle: "Our promise to parents",
    promises: [
      "Trained coaches, and never one adult alone with a child",
      "Small groups, roughly one coach for every 8 to 10 children",
      "Water breaks every session, and shade on hot days",
      "First aid on court, and a call to you if anything happens",
      "Children only leave with you or an adult you named",
      "No photos of your child unless you say yes",
    ],
    promiseNote:
      "By enrolling, you confirm you are the child's parent or guardian and agree to them taking part. Basketball is a physical sport and small knocks happen. Coaches give basic first aid and call you or your emergency contact straight away if anything more serious happens.",
    enrolEyebrow: "For parents and guardians",
    enrolTitle: "Enrol your child",
    enrolSubtitle:
      "Fill this once for all your children. A coach will call you within two days to book the free first session.",
    shareLabel: "Know another parent?",
    shareHeading: "Share Madina Minis",
    faqEyebrow: "Questions",
    faqTitle: "Parents ask",
    faq: [
      { q: "My child has never played. Is that okay?", a: "Yes. Most of our youngest players start from zero. Groups are set by age and level, so nobody is left behind." },
      { q: "What should they bring?", a: "Sports clothes, trainers or canvas shoes (no slippers), and a filled water bottle with their name on it. We provide the balls." },
      { q: "Is it only for boys?", a: "No. Girls and boys train together at this age, and we actively welcome girls." },
      { q: "What does the fee cover?", a: "GHS {fee} per child per month covers 2 or 3 coached sessions every week. It goes to coaches, balls, cones and court upkeep." },
      { q: "What if it rains or a session is cancelled?", a: "We message parents on WhatsApp as early as we can. Sessions we cancel are made up later in the month." },
      { q: "How do I see how my child is doing?", a: "Coaches give parents a short progress update at the end of every month, and you are always welcome to watch." },
    ],
    faqMorePrefix: "Another question? ",
    faqWhatsapp: "WhatsApp us",
    faqOr: " or ",
    faqSend: "send a message",
  },
};

export default en;
export type Messages = typeof en;
