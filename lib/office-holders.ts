import data from "@/content/governance/people.json";

/** Office holders and senators. All of it lives in public/content/governance/people.json. */
export type Officer = { id: string; name: string; title: string; unit: string; group: "apex" | "council" | "senate" | "convener"; council?: string; body?: string; note?: string };
export type Batch = { id: string; filter: string; programmes: string[]; label: string; full: string };
export type Senator = { id: string; name: string; batch: string };

export const term = data.term;
export const strength = data.strength;
export const source = data.source;
export const groupTitles = data.groups as Record<Officer["group"], string>;
export const officers = data.officers as Officer[];
export const batches = data.batches as Batch[];
export const senators = data.senators as Senator[];

export const officersIn = (group: Officer["group"]) => officers.filter(officer => officer.group === group);
export const officerById = (id: string) => officers.find(officer => officer.id === id);
export const leadersOfCouncil = (slug: string) => officers.filter(officer => officer.council === slug);
export const leadersOfBody = (body: string) => officers.filter(officer => officer.body === body);

/** "President, Students’ Gymkhana": the one-line form used where a card has no heading of its own. */
export const roleLine = (officer: Officer) => `${officer.title}, ${officer.unit}`;
