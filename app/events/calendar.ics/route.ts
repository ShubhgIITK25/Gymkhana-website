import { calendar } from "@/lib/calendar";
import { calendarFile } from "@/lib/calendar-file";

/** The calendar people subscribe to from the Events page. It is written once, when the site is built. */
const file = calendarFile(calendar.events, new Date());

/**
 * Marks the file as ready at build time, which the GitHub Pages build insists on.
 * The usual `dynamic = "force-static"` is not allowed in the normal build (cacheComponents).
 */
export const generateStaticParams = () => [{}];

export function GET() {
  return new Response(file, { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
}
