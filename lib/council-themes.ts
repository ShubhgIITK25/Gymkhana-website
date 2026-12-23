import gallery from "@/content/gallery/content.json";
import fests from "@/content/fests/content.json";

export type CouncilPhoto = { id: string; src: string; alt: string; title: string; credit: string; href: string };

const photoById = (id: string): CouncilPhoto => {
  const item = gallery.items.find(entry => entry.id === id);
  if (!item) throw new Error(`Gallery photo "${id}" is missing from gallery/content.json`);
  return { id, src: item.image, alt: item.alt, title: item.title, credit: item.credit.replace(" · Wikimedia Commons", ""), href: item.source };
};

/**
 * What each council page shows besides its club list. Photos are gallery ids (so credits stay in one place);
 * `fest` is the id of the council's flagship festival in fests/content.json.
 */
const config: Record<string, { hero: string; pictures: string[]; fest?: string; festPhoto?: string }> = {
  snt: { hero: "techkriti-robotics", pictures: ["techkriti-robogames", "techkriti-lecture", "techkriti-tech-planet"], fest: "techkriti", festPhoto: "techkriti-aeromodelling" },
  anc: { hero: "campus-library-reading", pictures: ["campus-kelkar-library", "campus-auditorium", "campus-lecture-hall", "campus-samtel"] },
  mnc: { hero: "antaragni-stage", pictures: ["antaragni-concert", "antaragni-floor-art", "antaragni-dance"], fest: "antaragni" },
  // No open-licence Udghosh photograph exists, so its festival panel has no photo.
  gns: { hero: "sports", pictures: [], fest: "udghosh" },
};

export function themeFor(slug: string) {
  const entry = config[slug];
  if (!entry) return null;
  const fest = fests.items.find(item => item.id === entry.fest);
  return { hero: photoById(entry.hero), pictures: entry.pictures.map(photoById), fest, festPhoto: entry.festPhoto ? photoById(entry.festPhoto) : null };
}
