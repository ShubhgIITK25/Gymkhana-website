import content from "@/content/fests/content.json";
import { festivals } from "@/data";

export type FestPhoto = { src: string; alt: string; caption: string; credit?: string; creditHref?: string; focus?: string };
export type Fest = {
  id: string; title: string; category: string; edition: string; start: string; end: string; when: string; short: string; note: string;
  description: string; href: string; register?: string; events: string; logo: string; logoBg: string;
  photos: FestPhoto[]; lineup: string[][];
};

export const fests = content.items as Fest[];
export const festPage = { title: content.title, description: content.description };

const heads = festivals.festivals as Record<string, { heads: { name: string; linkedin: string }[] }>;
export const festHeads = (id: string) => heads[id].heads.filter(head => head.name);
