import gallery from "@/content/gallery/content.json";
import fests from "@/content/fests/content.json";

export type CouncilPhoto = { id: string; src: string; alt: string; title: string; credit: string; href: string; focus?: string };

const photoById = (id: string): CouncilPhoto => {
  const item = gallery.items.find(entry => entry.id === id);
  if (!item) throw new Error(`Gallery photo "${id}" is missing from gallery/content.json`);
  return { id, src: item.image, alt: item.alt, title: item.title, credit: item.credit.replace(" · Wikimedia Commons", ""), href: item.source, focus: "focus" in item ? item.focus : undefined };
};

/**
 * What each council page shows besides its club list. Photos are gallery ids (so credits stay in one place);
 * `fest` is the id of the council's flagship festival in fests/content.json.
 */
const config: Record<string, { hero: string; pictures: string[]; fest?: string; festPhoto?: string }> = {
  snt: { hero: "techkriti-robogames", pictures: ["techkriti-robotics", "techkriti-lecture", "campus-cse"], fest: "techkriti", festPhoto: "techkriti-aeromodelling" },
  anc: { hero: "campus-library-corner", pictures: ["campus-lecture-complex", "campus-auditorium", "campus-lecture-hall", "campus-kelkar-library"] },
  mnc: { hero: "antaragni-stage", pictures: ["antaragni-concert", "antaragni-floor-art", "antaragni-dance"], fest: "antaragni" },
  // No photograph of Udghosh itself exists here, so its festival panel shows the sports ground.
  gns: { hero: "sports-pool", pictures: ["sports", "sports-pool-night"], fest: "udghosh", festPhoto: "sports-floodlights" },
};

export function themeFor(slug: string) {
  const entry = config[slug];
  if (!entry) return null;
  const fest = fests.items.find(item => item.id === entry.fest);
  return { hero: photoById(entry.hero), pictures: entry.pictures.map(photoById), fest, festPhoto: entry.festPhoto ? photoById(entry.festPhoto) : null };
}
