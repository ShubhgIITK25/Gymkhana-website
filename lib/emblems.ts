/**
 * How each logo sits in its round emblem. Logos arrive as round badges, wordmarks on
 * black or white squares, or transparent marks, so one rule cannot frame them all.
 *
 * ground: the disc colour. Match the logo's own background so its square edge disappears.
 * scale:  size of the logo in the disc. 1 fills it edge to edge; lower it when a wide
 *         wordmark would touch the rim, raise it when the art has a lot of empty margin.
 *
 * A logo that is not listed gets a white disc and a scale that always fits a square inside a circle.
 */
export type EmblemFrame = { ground: string; scale: number };

const fallback: EmblemFrame = { ground: "#fff", scale: 0.72 };

const frames: Record<string, EmblemFrame> = {
  // Round badges: fill the disc
  "aeromodelling-club": { ground: "#fff", scale: 1 },
  // Circular crops of the official Instagram profile pictures (already masked to a circle)
  outreach: { ground: "#fff", scale: 1 },
  "science-coffee-house": { ground: "#fff", scale: 1 },
  "career-development-wing": { ground: "#fff", scale: 1 },
  "international-relations-wing": { ground: "#fff", scale: 1 },
  "research-wing": { ground: "#fff", scale: 1 },
  "ug-academics-wing": { ground: "#fff", scale: 1 },
  "anime-society": { ground: "#fff", scale: 1 },
  "debate-and-discussion-society": { ground: "#fff", scale: 1 },
  "design-and-animation-club": { ground: "#fff", scale: 1 },
  "dramatics-club": { ground: "#fff", scale: 1 },
  "english-literary-society": { ground: "#fff", scale: 1 },
  "film-club": { ground: "#fff", scale: 1 },
  "fine-arts-club": { ground: "#fff", scale: 1 },
  "hindi-sahitya-sabha": { ground: "#fff", scale: 1 },
  "humour-house": { ground: "#fff", scale: 1 },
  "music-club": { ground: "#fff", scale: 1 },
  "photography-club": { ground: "#fff", scale: 1 },
  "quiz-club": { ground: "#fff", scale: 1 },
  "student-film-society": { ground: "#fff", scale: 1 },
  // Games and Sports logos, circular crops of the official Instagram pictures
  "adventures-club": { ground: "#fff", scale: 1 },
  aquatics: { ground: "#fff", scale: 1 },
  athletics: { ground: "#fff", scale: 1 },
  badminton: { ground: "#fff", scale: 1 },
  basketball: { ground: "#fff", scale: 1 },
  "boxing-club": { ground: "#fff", scale: 1 },
  "card-and-board-games-club": { ground: "#fff", scale: 1 },
  "chess-club": { ground: "#fff", scale: 1 },
  cricket: { ground: "#fff", scale: 1 },
  football: { ground: "#fff", scale: 1 },
  "skating-club": { ground: "#fff", scale: 1 },
  "squash-club": { ground: "#fff", scale: 1 },
  "table-tennis": { ground: "#fff", scale: 1 },
  "taekwondo-club": { ground: "#fff", scale: 1 },
  volleyball: { ground: "#fff", scale: 1 },
  weightlifting: { ground: "#fff", scale: 1 },
  ppo: { ground: "#fff", scale: 1 },
  "election-commission": { ground: "#fff", scale: 1 },
  "electronics-club": { ground: "#ececec", scale: 1 },
  auv: { ground: "#fff", scale: 1.04 },
  descon: { ground: "#4b5550", scale: 1.02 },
  pclub: { ground: "#fff", scale: 1.01 },
  "vox-populi": { ground: "#fff", scale: 1 },
  "game-development-society": { ground: "#a6a6a6", scale: 1.16 },
  // Marks on black
  "astronomy-club": { ground: "#000", scale: 1.2 },
  "brain-and-cognitive-society": { ground: "#000", scale: 0.98 },
  era: { ground: "#141a1c", scale: 1.08 },
  "iitk-consulting-group": { ground: "#000", scale: 1.02 },
  "speedcubing-club": { ground: "#000", scale: 0.94 },
  // Marks on white
  "aerial-robotics": { ground: "#fff", scale: 0.88 },
  financeclub: { ground: "#fff", scale: 0.86 },
  "robotics-club": { ground: "#fff", scale: 0.9 },
  motorsports: { ground: "#fff", scale: 0.88 },
  // Transparent marks
  humanoid: { ground: "#fff", scale: 0.76 },
  "team-vision": { ground: "#fff", scale: 0.86 },
  cwc: { ground: "#fff", scale: 0.76 },
  ecell: { ground: "#fff", scale: 0.7 },
};

/** Frame for a logo path such as /content/images/logos/pclub.png. */
export const emblemFrame = (logo: string) => frames[logo.replace(/^.*\/|\.\w+$/g, "")] ?? fallback;
