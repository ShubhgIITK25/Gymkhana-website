import data from "@/content/councils/snt.json";
import { snt as people } from "@/data";
import { groupPeople, named, toMember } from "@/lib/holders";

/** The Science and Technology Council page (/snt). Its words are in public/content/councils/snt.json, its people in data/<year>/snt.json. */
export type SiteLink = { label: string; href: string };
export type Member = { name: string; post: string; note?: string; email?: string; photo?: string; links?: SiteLink[]; /** Nobody holds the post yet: the card is a placeholder. */ open?: boolean };
export type Group = { id: string; name: string; type: string; since?: string; about: string; photo: string; alt: string; logo: string; links?: SiteLink[]; page?: string; people: Member[] };
export type Upcoming = { name: string; by: string; month: string; day?: string; when?: string };

type Words = Omit<typeof data, "past" | "groups" | "upcoming"> & { past: { term: string; people: Member[] }[]; groups: (Omit<Group, "people"> & { club: string })[]; upcoming: Upcoming[] };

/** The page's words and pictures, joined with the council's people from data/<year>/snt.json. */
const words = data as Words;
export const snt = {
  ...words, term: people.term,
  executives: named([...people.generalSecretaries, ...people.instituteSecretaries]).map(holder => ({ ...toMember(holder), post: holder.unit ? `${holder.post}, Science and Technology` : holder.post })),
  advisor: toMember(people.advisor),
  coordinators: named(people.coordinators).map(holder => toMember(holder)),
  groups: words.groups.map(group => ({ ...group, people: groupPeople("snt", group.club).map(holder => toMember(holder)) })) as Group[],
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
