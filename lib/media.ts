/**
 * The media catalogue: every clip and photo set shown on the public site.
 *
 * Each clip has three files that share a slug:
 *   /videos/clips/<slug>.mp4          full clip with sound, loaded on click
 *   /videos/clips/preview/<slug>.mp4  5s silent loop, loaded on hover / in view
 *   /images/clips/<slug>.jpg          poster frame taken from the clip itself
 */

import type { Locale } from "@/lib/i18n/config";

export type Localized = Record<Locale, string>;

export interface Clip {
  slug: string;
  title: Localized;
  /** Landscape clips are 16:9; everything else is 9:16 phone footage. */
  wide?: boolean;
}

export interface Photo {
  src: string;
  alt: Localized;
  width: number;
  height: number;
}

export const clipSrc = (slug: string) => `/videos/clips/${slug}.mp4`;
export const clipPreview = (slug: string) => `/videos/clips/preview/${slug}.mp4`;
export const clipPoster = (slug: string) => `/images/clips/${slug}.jpg`;

/* ─── Clips ──────────────────────────────────────────────────────────────── */

export const RIVALRY_CLIPS: Clip[] = [
  { slug: "nadir-killer-3", title: { en: "Nadir's killer three", fr: "Le trois points assassin de Nadir" } },
  { slug: "brandon-coast-to-coast", title: { en: "Brandon, coast to coast", fr: "Brandon, d'un panier à l'autre" } },
  { slug: "brandon-floater", wide: true, title: { en: "Brandon's floater", fr: "Le floater de Brandon" } },
  { slug: "hafiz-putback", title: { en: "Hafiz putback", fr: "Hafiz au rebond offensif" } },
  { slug: "peter-smooth-lay", title: { en: "Peter's smooth layup", fr: "Le double-pas tout en douceur de Peter" } },
  { slug: "peter-tricks-brandon", wide: true, title: { en: "Peter fools Brandon", fr: "Peter mystifie Brandon" } },
  { slug: "nadir-assist", title: { en: "Nadir finds T for the layup", fr: "Nadir sert T pour le double-pas" } },
  { slug: "zadoc-three", title: { en: "Zadoc from deep", fr: "Zadoc de loin" } },
  { slug: "mustafa-blocked", wide: true, title: { en: "Mustafa meets the block", fr: "Mustafa se fait contrer" } },
  { slug: "peter-three-steal", title: { en: "Peter: three, then a steal", fr: "Peter : trois points puis interception" } },
  { slug: "youngins-putback", wide: true, title: { en: "Youngins clean the glass", fr: "Les Youngins au rebond" } },
  { slug: "mustafa-post-play", wide: true, title: { en: "Mustafa works the post", fr: "Mustafa au poste bas" } },
];

export const LAUNCH_CLIPS: Clip[] = [
  { slug: "launch-highlights", title: { en: "Madina vs Kawukudi: the highlights", fr: "Madina contre Kawukudi : les temps forts" } },
  { slug: "launch-tipoff-crowd", wide: true, title: { en: "A full house courtside", fr: "La foule au bord du terrain" } },
  { slug: "launch-team-huddle", title: { en: "The team huddle", fr: "Le cri de l'équipe" } },
  { slug: "launch-paint-battle", title: { en: "Battle in the paint", fr: "Bataille dans la raquette" } },
  { slug: "launch-game-run", wide: true, title: { en: "Madina on the attack", fr: "Madina à l'attaque" } },
];

export const LEGENDS_CLIPS: Clip[] = [
  { slug: "legends-highlights", title: { en: "Night of Legends: the highlights", fr: "Night of Legends : les temps forts" } },
  { slug: "legends-t-three", title: { en: "T shoots, then walks off", fr: "T tire et s'en va déjà" } },
  { slug: "legends-mustafa-drive", title: { en: "Mustafa drives with authority", fr: "Mustafa pénètre avec autorité" } },
  { slug: "legends-warmup", title: { en: "Old Gees warming up", fr: "L'échauffement des Old Gees" } },
];

export const PICKUP_CLIPS: Clip[] = [
  { slug: "training-scrimmage", title: { en: "Training scrimmage", fr: "Opposition à l'entraînement" } },
  { slug: "pickup-reel", title: { en: "Pickup, up close", fr: "Match libre, vu de près" } },
  { slug: "training-dusk", title: { en: "Zurak training at dusk", fr: "Entraînement Zurak au crépuscule" } },
  { slug: "pickup-night", title: { en: "Night runs", fr: "Matchs de nuit" } },
];

export const BUILD_CLIPS: Record<"before" | "during" | "after", Clip[]> = {
  before: [
    { slug: "build-before", title: { en: "Still playing on it", fr: "On y jouait quand même" } },
  ],
  during: [
    { slug: "build-welding", title: { en: "Welding the new hoop posts", fr: "Soudure des nouveaux poteaux" } },
    { slug: "build-concrete", title: { en: "Setting the base in concrete", fr: "Coulage de la base en béton" } },
    { slug: "build-hoops-up", title: { en: "Paint down, hoops going up", fr: "Peinture finie, paniers en pose" } },
  ],
  after: [
    { slug: "build-first-night", title: { en: "First night under the lights", fr: "Première nuit sous les projecteurs" } },
    { slug: "build-first-runs", title: { en: "First runs on the new floor", fr: "Premiers matchs sur le nouveau sol" } },
  ],
};

/** The homepage reel: one from each side of the court's life. */
const FEATURED_SLUGS = [
  "nadir-killer-3",
  "launch-team-huddle",
  "training-scrimmage",
  "legends-t-three",
  "peter-smooth-lay",
  "build-first-runs",
];

const ALL_CLIPS = [
  ...RIVALRY_CLIPS, ...LAUNCH_CLIPS, ...LEGENDS_CLIPS, ...PICKUP_CLIPS,
  ...BUILD_CLIPS.before, ...BUILD_CLIPS.during, ...BUILD_CLIPS.after,
];

export const FEATURED_CLIPS: Clip[] = FEATURED_SLUGS.map(
  (slug) => ALL_CLIPS.find((clip) => clip.slug === slug)!,
);

/* ─── Photos ─────────────────────────────────────────────────────────────── */

const J = "/images/journey";
const L = "/images/events/launch-day";

export const BUILD_PHOTOS: Record<"before" | "during" | "after", Photo[]> = {
  before: [
    { src: `${J}/before/abandoned-court.jpg`, width: 1600, height: 1200, alt: { en: "Faded court with a torn net", fr: "Terrain délavé au filet déchiré" } },
    { src: `${J}/before/brokencourt3.jpg`, width: 1600, height: 1200, alt: { en: "A bent rim over the worn surface", fr: "Un cercle tordu au-dessus du sol usé" } },
    { src: `${J}/before/brokencourtfarview.jpg`, width: 1200, height: 1600, alt: { en: "Neighbourhood kids playing on the old court", fr: "Des jeunes du quartier sur l'ancien terrain" } },
    { src: `${J}/before/brokencourtview.jpg`, width: 1200, height: 1600, alt: { en: "Paint peeling along the baseline", fr: "Peinture écaillée le long de la ligne de fond" } },
    { src: `${J}/before/brokencourt2.jpg`, width: 1200, height: 1600, alt: { en: "The worn sideline", fr: "La ligne de touche usée" } },
    { src: `${J}/before/before-2.jpg`, width: 1600, height: 1200, alt: { en: "Cracked edges around the slab", fr: "Bords fissurés autour de la dalle" } },
  ],
  during: [
    { src: `${J}/during/painting-workers.jpg`, width: 1600, height: 1200, alt: { en: "Painting the new surface", fr: "Peinture du nouveau sol" } },
    { src: `${J}/during/anchor-bolts.jpg`, width: 1600, height: 1200, alt: { en: "Anchor bolts set for the new hoops", fr: "Tiges d'ancrage pour les nouveaux paniers" } },
  ],
  after: [
    { src: `${J}/after/hero-court-sunset-aerial.jpg`, width: 1500, height: 1000, alt: { en: "The finished court at sunset", fr: "Le terrain terminé au coucher du soleil" } },
    { src: `${J}/after/hero-court-daytime-aerial.jpg`, width: 1500, height: 1000, alt: { en: "The finished court by day", fr: "Le terrain terminé en plein jour" } },
    { src: `${J}/after/hero-court.jpg`, width: 2400, height: 1800, alt: { en: "The new court", fr: "Le nouveau terrain" } },
    { src: `${J}/after/completed-evening.jpg`, width: 1462, height: 1097, alt: { en: "Evening at the finished court", fr: "Le soir sur le terrain terminé" } },
  ],
};

export const LAUNCH_PHOTOS: Photo[] = [
  { src: `${L}/action-shot-01.jpg`, width: 736, height: 1104, alt: { en: "Launch game action", fr: "Action du match d'ouverture" } },
  { src: `${L}/aziz-shooting.jpg`, width: 736, height: 1104, alt: { en: "Aziz shooting", fr: "Aziz au tir" } },
  { src: `${L}/courtsidemadinafans.jpg`, width: 736, height: 1104, alt: { en: "Madina fans courtside", fr: "Supporters de Madina au bord du terrain" } },
  { src: `${L}/hakeem-with-the-ball.jpg`, width: 1104, height: 736, alt: { en: "Hakeem with the ball", fr: "Hakeem balle en main" } },
  { src: `${L}/rebound-hustle.jpg`, width: 736, height: 1104, alt: { en: "Fighting for the rebound", fr: "Bataille au rebond" } },
  { src: `${L}/player-portrait-01.jpg`, width: 736, height: 1104, alt: { en: "Player portrait", fr: "Portrait de joueur" } },
  { src: `${L}/kawukudi-fast-break.jpg`, width: 736, height: 1104, alt: { en: "Kawukudi on the fast break", fr: "Contre-attaque de Kawukudi" } },
  { src: `${L}/chris-boxes-aziz-out.jpg`, width: 736, height: 1104, alt: { en: "Chris boxes Aziz out", fr: "Chris fait écran devant Aziz" } },
  { src: `${L}/shafic-courtside.jpg`, width: 736, height: 1104, alt: { en: "Shafic courtside", fr: "Shafic au bord du terrain" } },
  { src: `${L}/mad-guard1.jpg`, width: 736, height: 1104, alt: { en: "Madina guard", fr: "Meneur de Madina" } },
  { src: `${L}/kawukudi-player-pose1.jpg`, width: 736, height: 1104, alt: { en: "Kawukudi player", fr: "Joueur de Kawukudi" } },
  { src: `${L}/screen-set-center.jpg`, width: 736, height: 1104, alt: { en: "Setting the screen", fr: "Pose d'écran" } },
  { src: `${L}/game-pic11.jpg`, width: 1104, height: 736, alt: { en: "Game action", fr: "Action de jeu" } },
  { src: `${L}/kawukudi-get-into-pos.jpg`, width: 1104, height: 736, alt: { en: "Kawukudi getting into position", fr: "Kawukudi se met en place" } },
  { src: `${L}/moh-courtside-supporting-madina.jpg`, width: 654, height: 1104, alt: { en: "Moh supporting Madina", fr: "Moh soutient Madina" } },
  { src: `${L}/mcdwin-courtside.jpg`, width: 736, height: 1104, alt: { en: "Mcdwin courtside", fr: "Mcdwin au bord du terrain" } },
  { src: `${L}/shafic-courtside2.jpg`, width: 736, height: 1104, alt: { en: "Shafic watching the game", fr: "Shafic suit le match" } },
];

export const POSTERS: Photo[] = [
  { src: `${L}/event-poster.jpg`, width: 1728, height: 2304, alt: { en: "Madina vs Kawukudi", fr: "Madina contre Kawukudi" } },
  { src: "/images/events/posters/ogs-vs-youngings.png", width: 1728, height: 2304, alt: { en: "Old Gees vs Youngins", fr: "Old Gees contre Youngins" } },
  { src: "/images/events/posters/madina-vs-nima-match.png", width: 1728, height: 2304, alt: { en: "Madina vs Nima", fr: "Madina contre Nima" } },
  { src: `${L}/yfm-announcement.png`, width: 1170, height: 2532, alt: { en: "Y FM Ghana announces the launch", fr: "Y FM Ghana annonce l'ouverture" } },
  { src: "/images/events/posters/donor-appreciation.jpg", width: 1728, height: 2304, alt: { en: "Thank you to our donors", fr: "Merci à nos donateurs" } },
  { src: "/images/events/posters/lawyer-francis-appreciation.png", width: 1587, height: 2245, alt: { en: "Thank you, Lawyer Francis", fr: "Merci, Maître Francis" } },
  { src: "/images/events/posters/lawyer-richard-appreciation.png", width: 1587, height: 2245, alt: { en: "Thank you, Lawyer Richard", fr: "Merci, Maître Richard" } },
];
