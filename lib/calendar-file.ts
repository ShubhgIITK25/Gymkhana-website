import { addDays, timeTitle, type CalendarEvent } from "@/lib/calendar-dates";

const escape = (text: string) => text.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");
const plain = (day: string) => day.replaceAll("-", "");
/** Lines in a calendar file may not be longer than 75 bytes. */
const fold = (line: string) => new TextEncoder().encode(line).length <= 75 ? line : line.match(/.{1,18}/gu)!.join("\r\n ");
/** A time in Kanpur (5:30 ahead of UTC), as the file wants it. */
const moment = (day: string, time: string) => stampOf(new Date(`${day}T${time}:00+05:30`));
const stampOf = (date: Date) => `${date.toISOString().slice(0, 19).replace(/[-:]/g, "")}Z`;

/** The events as an .ics file, which Google Calendar, Outlook and Apple Calendar can follow. `made` is when it was written. */
export function calendarFile(events: CalendarEvent[], made: Date) {
  const lines = events.flatMap(event => {
    const timed = event.time && event.start === event.end;
    const about = [event.when && `Planned for: ${event.when}.`, event.time && !timed && `Each day at ${timeTitle(event.time, " ")}.`, event.note, `Organised by ${event.by}.`].filter(Boolean).join(" ");
    return ["BEGIN:VEVENT", `UID:${event.id}@gymkhana-website`, `DTSTAMP:${stampOf(made)}`,
      ...(timed ? [`DTSTART:${moment(event.start, event.time!)}`] : [`DTSTART;VALUE=DATE:${plain(event.start)}`, `DTEND;VALUE=DATE:${plain(addDays(event.end, 1))}`]),
      `SUMMARY:${escape(event.title)}`, `DESCRIPTION:${escape(about)}`, "TRANSP:TRANSPARENT", "END:VEVENT"];
  });
  return `${["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Students Gymkhana IIT Kanpur//Events//EN", "METHOD:PUBLISH", "X-WR-CALNAME:Students’ Gymkhana\\, IIT Kanpur", "X-WR-TIMEZONE:Asia/Kolkata", "REFRESH-INTERVAL;VALUE=DURATION:PT12H", "X-PUBLISHED-TTL:PT12H", ...lines, "END:VCALENDAR"].map(fold).join("\r\n")}\r\n`;
}
