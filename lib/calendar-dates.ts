/** Dates for the events calendar. Days are written as 2027-01-09 and months as 2027-01, so they compare as text and no time zone can shift them. */
export type CalendarGroup = { id: string; label: string; name: string; href: string };
export type CalendarType = { id: string; label: string };
export type CalendarEvent = { id: string; title: string; group: string; type?: string; start: string; end: string; /** Replaces the dates when only a rough time is known. */ when?: string; /** 24-hour, such as 15:00. */ time?: string; note?: string; by: string; href: string };

export const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const utc = (day: string) => new Date(`${day}T00:00:00Z`);
const text = (date: Date) => date.toISOString().slice(0, 10);

export const addDays = (day: string, count: number) => { const date = utc(day); date.setUTCDate(date.getUTCDate() + count); return text(date); };
/** The first day of the month `count` months away. */
export const addMonths = (day: string, count: number) => { const date = utc(`${day.slice(0, 7)}-01`); date.setUTCMonth(date.getUTCMonth() + count); return text(date); };
export const daysBetween = (from: string, to: string) => Math.round((utc(to).getTime() - utc(from).getTime()) / 86_400_000);
export const dayNumber = (day: string) => Number(day.slice(8));
export const weekdayOf = (day: string) => weekdays[utc(day).getUTCDay()];
/** The Sunday that starts a day's week. */
export const weekOf = (day: string) => addDays(day, -utc(day).getUTCDay());
export const monthTitle = (day: string) => `${monthNames[Number(day.slice(5, 7)) - 1]} ${day.slice(0, 4)}`;
export const dayTitle = (day: string) => `${dayNumber(day)} ${monthTitle(day)}`;

/** "9 January 2027", "20 to 21 January 2027", "31 January to 2 February 2027". */
export function rangeTitle(start: string, end: string) {
  if (start === end) return dayTitle(start);
  if (start.slice(0, 7) === end.slice(0, 7)) return `${dayNumber(start)} to ${dayTitle(end)}`;
  return `${start.slice(0, 4) === end.slice(0, 4) ? dayTitle(start).slice(0, -5) : dayTitle(start)} to ${dayTitle(end)}`;
}

/** "3pm" or "9:30am"; with a space for running text. */
export function timeTitle(time: string, space = "") {
  const [hour, minute] = time.split(":").map(Number);
  return `${hour % 12 || 12}${minute ? `:${String(minute).padStart(2, "0")}` : ""}${space}${hour < 12 ? "am" : "pm"}`;
}

/** "9 Jan". */
export const shortDay = (day: string) => `${dayNumber(day)} ${monthNames[Number(day.slice(5, 7)) - 1].slice(0, 3)}`;

/** When an event is, in words. */
export function datesOf({ start, end, when, time }: Pick<CalendarEvent, "start" | "end" | "when" | "time">) {
  const days = when ?? (start === end ? `${weekdayOf(start)}, ${dayTitle(start)}` : rangeTitle(start, end));
  return time ? `${days}, ${timeTitle(time, " ")}${start === end ? "" : " each day"}` : days;
}

/** An event with a time on a single day: a line in the month, a block among the hours of a week or day. */
export const isTimed = (event: CalendarEvent) => Boolean(event.time) && event.start === event.end;

/** Runs for more than two weeks, such as a term-long project. Listed once under the calendar: as a strip through every week it would hide which day is which. */
export const isLong = (event: CalendarEvent) => daysBetween(event.start, event.end) >= 14;

export type Bar = { event: CalendarEvent; from: number; span: number; lane: number; starts: boolean; ends: boolean };

/** Places events in rows across `count` days, so that no two overlap. */
export function barsFor(first: string, count: number, events: CalendarEvent[]): Bar[] {
  const last = addDays(first, count - 1), full: number[] = [];
  return events.filter(event => event.start <= last && event.end >= first).map(event => {
    const from = Math.max(0, daysBetween(first, event.start)), to = Math.min(count - 1, daysBetween(first, event.end));
    let lane = full.findIndex(until => until < from);
    if (lane < 0) lane = full.length;
    full[lane] = to;
    return { event, from, span: to - from + 1, lane, starts: event.start >= first, ends: event.end <= last };
  });
}
