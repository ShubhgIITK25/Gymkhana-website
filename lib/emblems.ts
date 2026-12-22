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
