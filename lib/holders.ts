import { anc, cells, festivals, gns, mnc, presidentsOffice, senate, snt } from "@/data";
import type { Member } from "@/lib/snt";

/** A person as written in data/<year>/*.json. A field that is "" is not known. */
export type Holder = {
  id?: string; name: string; post: string; unit?: string; council?: string; body?: string; department?: string; programme?: string;
  image?: string; email?: string; linkedin?: string; github?: string; instagram?: string;
  /** A name or photo that only the Leadership and Support & Contact pages show, while the council's own page stays as it is. */
  leadership?: { name?: string; image?: string };
};
type Council = { generalSecretaries: Holder[]; instituteSecretaries: Holder[]; coordinators: Holder[]; groups: Record<string, Holder[]> };
type Cell = { heads: Holder[]; wings: Record<string, Holder[]> };

const councils = { anc, gns, mnc, snt } as unknown as Record<string, Council>;
const cellList = cells.cells as unknown as Record<string, Cell>;

/** Posts that have someone in them. */
export const named = (holders: readonly Holder[] = []) => holders.filter(holder => holder.name);

export const president = presidentsOffice.president as Holder;
export const presidentsMembers = presidentsOffice.members as Holder[];
export const senateOfficers = senate.officers as Holder[];
export const conveners = senate.conveners as Holder[];
export const generalSecretaries = (council: string) => councils[council]?.generalSecretaries ?? [];
export const instituteSecretaries = (council: string) => councils[council]?.instituteSecretaries ?? [];
export const councilCoordinators = (council: string) => councils[council]?.coordinators ?? [];
export const cellHeads = Object.values(cellList).flatMap(cell => cell.heads);
export const festivalHeads = Object.values(festivals.festivals).flatMap(festival => festival.heads as Holder[]);

/** The coordinators, leaders or captains of a club, by its council and slug. */
export const groupPeople = (council: string, slug: string) => named(councils[council]?.groups[slug]);

/** Everyone in data/<year>/, for checks. */
export const everyone: Holder[] = [
  president, ...presidentsMembers, ...senateOfficers, ...conveners, ...Object.values(senate.nominees as Record<string, Holder[]>).flat(),
  ...Object.values(councils).flatMap(council => [...council.generalSecretaries, ...council.instituteSecretaries, ...council.coordinators, ...Object.values(council.groups).flat()]),
  snt.advisor as Holder, ...Object.values(cellList).flatMap(cell => [...cell.heads, ...Object.values(cell.wings).flat()]), ...festivalHeads,
];

/** Photos given in the JSON, by the id of the post. */
export const imageById: Record<string, string> = Object.fromEntries(
  [president, ...presidentsMembers, ...senateOfficers, ...conveners, ...Object.keys(councils).flatMap(generalSecretaries), ...cellHeads, ...festivalHeads]
    .filter(holder => holder.id && holder.image).map(holder => [holder.id!, holder.image!]));

/** LinkedIn, GitHub and Instagram, for those a person has. */
export const profiles = (holder: Holder) => ([["LinkedIn", holder.linkedin], ["GitHub", holder.github], ["Instagram", holder.instagram]] as const)
  .flatMap(([label, href]) => href ? [{ label, href }] : []);

/** A person in the shape the people cards read. */
export function toMember(holder: Holder, photo = holder.image): Member {
  const links = profiles(holder);
  return { name: holder.name, post: holder.post, ...(holder.email && { email: holder.email }), ...(photo && { photo }), ...(links.length > 0 && { links }) };
}
