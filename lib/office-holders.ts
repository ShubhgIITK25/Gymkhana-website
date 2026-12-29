import { senate } from "@/data";
import { conveners, generalSecretaries, named, president, senateOfficers, type Holder } from "@/lib/holders";

/** Office holders and senators in the shape the governance pages read. They are written in data/<year>/. */
export type Officer = { id: string; name: string; title: string; unit: string; group: "apex" | "council" | "senate" | "convener"; council?: string; body?: string; note?: string };
export type Batch = { id: string; filter: string; programmes: string[]; label: string; full: string };
export type Senator = { id: string; name: string; batch: string; email?: string; phone?: string };

const [chairperson, ...otherOfficers] = senateOfficers;
const officer = (group: Officer["group"]) => ({ id, name, post, unit, council, body }: Holder): Officer => ({ id: id!, name, title: post, unit: unit!, group, council, body });

export const term = senate.term;
export const strength = senate.strength;
export const source = senate.source;
export const officers: Officer[] = [
  ...named([president, chairperson]).map(officer("apex")),
  ...["anc", "snt", "mnc", "gns"].flatMap(council => named(generalSecretaries(council)).map(officer("council"))),
  ...named(otherOfficers).map(officer("senate")),
  ...named(conveners).map(officer("convener")),
];
export const batches = senate.batches as Batch[];
export const senators = senate.senators as Senator[];

export const officersIn = (group: Officer["group"]) => officers.filter(officer => officer.group === group);
export const officerById = (id: string) => officers.find(officer => officer.id === id);
export const leadersOfCouncil = (slug: string) => officers.filter(officer => officer.council === slug);
export const leadersOfBody = (body: string) => officers.filter(officer => officer.body === body);

/** "President, Students’ Gymkhana": the one-line form used where a card has no heading of its own. */
export const roleLine = (officer: Officer) => `${officer.title}, ${officer.unit}`;
