import data from "@/content/events/calendar.json";
import { snt } from "@/lib/snt";
import type { CalendarEvent, CalendarGroup, CalendarType } from "@/lib/calendar-dates";

export { datesOf } from "@/lib/calendar-dates";

type Entry = Omit<CalendarEvent, "by" | "href"> & { club?: string };

/** Stops the build on a mistake in calendar.json, and says which entry it is in. */
function check(entry: Entry) {
  const day = (value: string) => /^\d{4}-\d\d-\d\d$/.test(value) && new Date(`${value}T00:00:00Z`).toISOString().startsWith(value);
  const wrong = !day(entry.start) || !day(entry.end) ? "start and end must be real dates written as 2027-01-09"
    : entry.end < entry.start ? "end is before start"
    : !data.groups.some(group => group.id === entry.group) ? `there is no group "${entry.group}"`
    : entry.type && !data.types.some(type => type.id === entry.type) ? `there is no type "${entry.type}"`
    : entry.time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(entry.time) ? "time must be written as 15:00"
    : entry.club && !snt.groups.some(group => group.id === entry.club) ? `there is no SnT group "${entry.club}"`
    : data.events.filter(other => other.id === entry.id).length > 1 ? "another event has the same id"
    : null;
  if (wrong) throw new Error(`public/content/events/calendar.json, "${entry.id}": ${wrong}.`);
}

/** The events of the Events page's calendar (public/content/events/calendar.json), each with its organiser's name and page. */
export const calendar: { opens: string; groups: CalendarGroup[]; types: CalendarType[]; events: CalendarEvent[] } = {
  opens: data.opens,
  groups: data.groups,
  types: data.types,
  events: (data.events as Entry[]).map(({ club, ...entry }) => {
    check({ club, ...entry });
    const group = data.groups.find(item => item.id === entry.group)!;
    const host = snt.groups.find(item => item.id === club);
    return { ...entry, by: host?.name ?? group.name, href: host ? `/snt#${host.id}` : group.href };
  }).sort((a, b) => a.start.localeCompare(b.start) || b.end.localeCompare(a.end)),
};
