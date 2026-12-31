import content from "@/content/fests/content.json";

export type FestPhoto = { src: string; alt: string; caption: string; credit?: string; creditHref?: string; focus?: string };
export type Fest = {
  id: string; title: string; category: string; edition: string; start: string; end: string; when: string; short: string; note: string;
  description: string; href: string; instagram: string; register?: string; events: string; logo: string; logoBg: string; badge: string;
  photos: FestPhoto[]; lineup: string[][];
};

export const fests = content.items as Fest[];
export const festPage = { title: content.title, description: content.description };
