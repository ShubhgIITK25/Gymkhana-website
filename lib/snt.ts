import data from "@/content/councils/snt.json";

/** The Science and Technology Council page (/snt). Everything on it is in public/content/councils/snt.json. */
export type SiteLink = { label: string; href: string };
export type Member = { name: string; post: string; note?: string; email?: string; photo?: string; links?: SiteLink[] };
export type Group = { id: string; name: string; type: string; since?: string; about: string; photo: string; alt: string; logo: string; links?: SiteLink[]; page?: string; people: Member[] };
export type Upcoming = { name: string; by: string; month: string; day?: string; when?: string };

export const snt = data as Omit<typeof data, "executives" | "coordinators" | "advisor" | "past" | "groups" | "upcoming"> & {
  executives: Member[]; coordinators: Member[]; advisor: Member; past: { term: string; people: Member[] }[]; groups: Group[]; upcoming: Upcoming[];
};

/** How the document names each kind of group, in the order the page lists them. */
export const groupKinds = [
  { type: "Club", title: "Clubs" },
  { type: "Society", title: "Societies" },
  { type: "Hobby Group", title: "Hobby groups" },
  { type: "Team", title: "Teams" },
] as const;

/** Adds the GitHub Pages folder, which Next does not add to a plain <img>. */
export const file = (src: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
