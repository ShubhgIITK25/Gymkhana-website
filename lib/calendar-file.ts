import { addDays, type CalendarEvent } from "@/lib/calendar-dates";

const escape = (text: string) => text.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");
const plain = (day: string) => day.replaceAll("-", "");
/** Lines in a calendar file may not be longer than 75 bytes. */
const fold = (line: string) => new TextEncoder().encode(line).length <= 75 ? line : line.match(/.{1,24}/gu)!.join("\r\n ");
/** A time in Kanpur (5:30 ahead of UTC), as the file wants it. */
const moment = (day: string, time: string) => `${new Date(`${day}T${time}:00+05:30`).toISOString().slice(0, 19).replace(/[-:]/g, "")}Z`;

/** The events as an .ics file, which Google Calendar, Outlook and Apple Calendar can open. */
export function calendarFile(events: CalendarEvent[], site: string) {
  const stamp = `${new Date().toISOString().slice(0, 19).replace(/[-:]/g, "")}Z`;
  const lines = events.flatMap(event => {
    const timed = event.time && event.start === event.end;
    const about = [event.when && `Planned for: ${event.when}.`, event.note, `Organised by ${event.by}. Dates are the organisers’ plans and can move.`].filter(Boolean).join(" ");
    return ["BEGIN:VEVENT", `UID:${event.id}@gymkhana-website`, `DTSTAMP:${stamp}`,
      ...(timed ? [`DTSTART:${moment(event.start, event.time!)}`] : [`DTSTART;VALUE=DATE:${plain(event.start)}`, `DTEND;VALUE=DATE:${plain(addDays(event.end, 1))}`]),
      `SUMMARY:${escape(event.title)}`, `DESCRIPTION:${escape(about)}`, `URL:${site}#${event.id}`, "END:VEVENT"];
  });
  return `${["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Students Gymkhana IIT Kanpur//Events//EN", "X-WR-CALNAME:Students’ Gymkhana\\, IIT Kanpur", ...lines, "END:VCALENDAR"].map(fold).join("\r\n")}\r\n`;
}

/** Saves the events to the visitor's computer. */
export function saveCalendar(events: CalendarEvent[], name: string) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([calendarFile(events, `${location.origin}${location.pathname}`)], { type: "text/calendar;charset=utf-8" }));
  link.download = `${name}.ics`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
