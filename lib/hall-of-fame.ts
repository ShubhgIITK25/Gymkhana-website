import data from "@/content/hall-of-fame/content.json";
import interhall from "@/content/events/interhall.json";
import { snt } from "@/lib/snt";

/** The Hall of Fame page's records (public/content/hall-of-fame/content.json), joined with the results the SnT Council's page already holds. */
export type Medal = { medal: string; event: string; by: string };
export type TechMeet = { edition: string; year: string; host?: string; points?: string; note?: string; medals: Medal[]; place: string; name: string };
export type SportsMeet = { name: string; results: { event: string; men: string; women: string }[] };
export type Standing = { event: string; pools: { name: string; logo: string }[] };

export const awards = data.awards;

export const techMeets: TechMeet[] = data.interIit.tech.map(meet => ({
  ...meet,
  place: snt.interIit.find(item => meet.edition && item.edition === meet.edition)?.place ?? "",
  name: meet.edition ? `Tech Meet ${meet.edition}` : `Tech Meet ${meet.year}`,
}));
export const sportsMeets: SportsMeet[] = data.interIit.sports.meets;
export const sportsElsewhere = data.interIit.sports.others;
export const culturalMeets: SportsMeet[] = data.interIit.cultural.meets;
export const clubWins = snt.achievements;

const pool = (name: string) => ({ name, logo: interhall.pools.find(item => item.name === name)?.logo ?? "" });

/** The General Championship, year by year: the overall table first, then each event. An empty list is still to be added. */
export const championship: { year: string; standings: Standing[] }[] = data.championship.years.map(({ year, takneek, overall, standings }) => ({
  year,
  standings: [
    { event: "Overall", pools: overall },
    ...data.championship.events.map(event => ({ event, pools: event === "Takneek" ? snt.takneek.standings.find(item => item.year === takneek)?.pools ?? [] : (standings as Record<string, string[]>)[event] ?? [] })),
  ].map(row => ({ event: row.event, pools: row.pools.map(pool) })),
}));
