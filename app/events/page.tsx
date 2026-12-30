import type { Metadata } from "next";
import { CampusShell } from "@/components/campus-shell";
import { EventsCalendar } from "@/components/events-calendar";
import { calendar } from "@/lib/calendar";
import content from "@/content/events/content.json";

export const metadata: Metadata = { title: "Events" };

export default function Page() {
  return <CampusShell current="/events" banner={<EventsCalendar title={content.title} description={content.description} photo={{ src: "/content/images/gallery/campus-open-air-theatre.webp" }} events={calendar.events} groups={calendar.groups} opens={calendar.opens} />} />;
}
