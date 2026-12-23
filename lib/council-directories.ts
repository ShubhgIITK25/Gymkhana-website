import type { Club } from "@/lib/bodies";

/**
 * Per-council settings for the club carousel on /snt, /anc, /mnc and /gns.
 * Club names, types and descriptions stay in content/bodies/content.json; this file only holds presentation.
 */
export type CouncilDirectory = {
  /** Short tag printed top-left on every card. */
  tag: string;
  /** Accessible name of the carousel region. */
  label: string;
  /** Example search shown in the empty search box. */
  placeholder: string;
  /** Use the council's own `tone` colour instead of the shared peach theme. */
  toned: boolean;
  /** Monogram on the card seal, by club slug. Clubs not listed get initials from their name. */
  monograms: Record<string, string>;
  /** Focus tags on the back of a card, by club slug. Optional: a club without tags shows its type only. */
  focus?: Record<string, string[]>;
};

export const councilDirectories: Record<string, CouncilDirectory> = {
  // The cells with wings use the same card deck.
  cwc: {
    tag: "CWC", label: "Community Welfare Cell wings", placeholder: "", toned: false,
    monograms: { prakriti: "PK", prayas: "PY", raktarpan: "RT", unmukt: "UM", "vivekananda-samiti": "VS" },
  },
  outreach: {
    tag: "Outreach", label: "Outreach Cell wings", placeholder: "", toned: false,
    monograms: { alumni: "AL", creative: "CR", campus: "CA" },
  },
  snt: {
    tag: "S&T",
    label: "Science and Technology clubs",
    placeholder: "Try robotics or astronomy",
    toned: true,
    monograms: {
      "robotics-club": "RC", "electronics-club": "EC", "astronomy-club": "AC",
      "aeromodelling-club": "AM", financeclub: "FA", pclub: "PC", "speedcubing-club": "SC",
      "brain-and-cognitive-society": "BCS", descon: "DS", "game-development-society": "GDS",
      "iitk-consulting-group": "ICG", "science-coffee-house": "SCH", "aerial-robotics": "AR",
      auv: "AUV", era: "ERA", humanoid: "TH", motorsports: "IM", "team-vision": "TV",
      "outreach-and-connect-wing": "OCW", web: "W",
    },
    // Taken from each group's own name or logo. Ask the club before adding anything more specific.
    focus: {
      "aeromodelling-club": ["Model aircraft"], "astronomy-club": ["Astronomy"], "electronics-club": ["Electronics"],
      financeclub: ["Finance", "Analytics"], pclub: ["Programming"], "robotics-club": ["Robotics"], "speedcubing-club": ["Speedcubing"],
      "brain-and-cognitive-society": ["Brain science", "Cognition"], descon: ["Design", "Construction"], "game-development-society": ["Game development"],
      "iitk-consulting-group": ["Consulting"], "science-coffee-house": ["Science"], "aerial-robotics": ["Aerial robotics"],
      auv: ["Underwater vehicles", "Autonomy"], era: ["Robotics", "Autonomy"], humanoid: ["Humanoid robots"], motorsports: ["Motorsport"],
      "team-vision": ["Ground vehicles", "Autonomy"], "outreach-and-connect-wing": ["Outreach"], web: ["Web"],
    },
  },
  mnc: {
    tag: "MnC",
    label: "Media and Cultural clubs and societies",
    placeholder: "Try dance, film or quiz",
    toned: true,
    monograms: {
      "book-club": "BC", "dance-club": "DC", "design-and-animation-club": "DAC", "dramatics-club": "DRC",
      "fine-arts-club": "FAC", "film-club": "FC", "hindi-sahitya-sabha": "HSS", "humour-house": "HH",
      "music-club": "MC", "photography-club": "PC", "quiz-club": "QC", "anime-society": "AS",
      "debate-and-discussion-society": "DDS", "english-literary-society": "ELS", "student-film-society": "SFS",
    },
  },
  anc: {
    tag: "AnC",
    label: "Academics and Career wings",
    placeholder: "Try research or careers",
    toned: true,
    monograms: {
      "ug-academics-wing": "UGA", "research-wing": "RW", "international-relations-wing": "IR", "career-development-wing": "CD",
    },
  },
  gns: {
    tag: "GnS",
    label: "Games and Sports teams and clubs",
    placeholder: "Try cricket or chess",
    toned: true,
    monograms: {
      athletics: "ATH", aquatics: "AQ", badminton: "BD", basketball: "BB", cricket: "CR", football: "FB",
      hockey: "HK", "lawn-tennis": "LT", "table-tennis": "TT", volleyball: "VB", weightlifting: "WL",
      "squash-club": "SQ", "chess-club": "CC", "card-and-board-games-club": "CBG", "boxing-club": "BX",
      "skating-club": "SK", "taekwondo-club": "TKD", "shooting-club": "SH", "joggers-club": "JC",
      "adventures-club": "AC", "rock-climbing": "RC",
    },
  },
};

export const directoryFor = (council?: string) => (council ? councilDirectories[council] : undefined);

const minor = new Set(["and", "of", "the", "&", "/"]);

/** Seal text for a card: the curated monogram, else up to three initials of the name. */
export function monogram(club: Club) {
  const curated = directoryFor(club.council)?.monograms[club.slug];
  if (curated) return curated;
  const words = club.name.split(/\s+/).filter(word => word && !minor.has(word.toLowerCase()));
  return words.map(word => word[0].toUpperCase()).join("").slice(0, 3) || club.name[0];
}
