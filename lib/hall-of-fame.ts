import data from "@/content/hall-of-fame/content.json";
import interhall from "@/content/events/interhall.json";
import { file, snt } from "@/lib/snt";

/** The Hall of Fame page's records (public/content/hall-of-fame/content.json), joined with the results the SnT Council's page already holds. */
export type Result = { medal: string; event: string; by: string };
export type Meet = { id: string; kind: "Technology" | "Cultural" | "Sports"; title: string; session: string; place: string; results: Result[] };
/** `only` is the one event a pool takes part in; without it the pool is in them all. */
export type Pool = { name: string; logo: string; only?: string };
export type Season = { year: string; standings: { event: string; pools: Pool[] }[] };
/** What the file may say about a meet. Its `date`, `host`, `points`, `note`, `photo` and `source` are kept on file and not shown. A sports meet's edition is an ordinal (58th) and leads its name. */
type MeetRecord = { edition?: string; year?: string; session?: string; date?: string; host?: string; place?: string; points?: string; note?: string; photo?: string; alt?: string; focus?: string; source?: string | string[]; medals: Result[] };

export const awards = data.awards;
/** Longest description first, so the cards in a row are about the same height. */
export const clubWins = [...snt.achievements].sort((a, b) => b.text.length - a.text.length);

const meet = (kind: Meet["kind"], name: string) => (item: MeetRecord): Meet => ({
  id: `${kind}-${item.edition || item.year}`.toLowerCase(), kind,
  title: kind === "Sports" && item.edition ? `${item.edition} Inter IIT ${name}` : `Inter IIT ${name} ${item.edition || item.year}`,
  session: item.session ?? "",
  place: item.place ?? "",
  results: item.medals,
});
const tech = (data.interIit.tech as MeetRecord[]).map(item => ({ ...item, place: snt.interIit.find(({ edition }) => item.edition && edition === item.edition)?.place ?? item.place }));
const sports = (data.interIit.sports.meets as MeetRecord[]).map(meet("Sports", "Sports Meet"));

const techMeets = tech.map(meet("Technology", "Tech Meet"));
/** Newest first: each cultural meet goes ahead of the Tech Meet of its own academic year, and the sports meets close the list. */
export const meets: Meet[] = (data.interIit.cultural.meets as MeetRecord[]).map(meet("Cultural", "Cultural Meet")).reduceRight((list, item) => {
  const at = list.findIndex(other => other.session && other.session <= item.session);
  return at < 0 ? [...list, item] : [...list.slice(0, at), item, ...list.slice(at)];
}, techMeets).concat(sports);

const pool = ({ name, logo, only }: { name: string; logo?: string; only?: string }): Pool => ({ name, logo: logo ? file(logo) : "", only });
const poolNamed = (name: string) => pool(interhall.pools.find(item => item.name === name) ?? { name });
export const pools = interhall.pools.map(pool);

/** The General Championship, year by year: the overall table first, then each event. An empty list shows the pools without ranks. */
export const seasons: Season[] = data.championship.years.map(({ year, takneek, overall, standings }) => ({
  year,
  standings: [
    { event: "Overall", pools: overall as string[] },
    ...data.championship.events.map(event => ({ event, pools: event === "Takneek" ? snt.takneek.standings.find(item => item.year === takneek)?.pools ?? [] : (standings as Record<string, string[]>)[event] ?? [] })),
  ].map(row => ({ event: row.event, pools: row.pools.map(poolNamed) })),
}));
export const championshipEvents = data.championship.events;

/** The academic years with an Inter IIT result, newest first. The General Championship has its own list, in `seasons`. */
export const sessions = [...new Set(meets.map(item => item.session))].filter(Boolean).sort().reverse();
