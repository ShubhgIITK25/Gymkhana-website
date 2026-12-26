import type { Metadata } from "next";
import { CampusShell } from "@/components/campus-shell";
import type { CampusEntry } from "@/components/campus-list";
import { CampusMedia, StatusBadge } from "@/components/campus-media";
import { EventsCalendar } from "@/components/events-calendar";
import { CalendarIcon, ExternalIcon } from "@/components/icons";
import { calendar } from "@/lib/calendar";
import content from "@/content/events/content.json";

export const metadata: Metadata = { title: "Events" };

export default function Page() {
  const spotlight = (content.items as CampusEntry[]).find(item => item.status === "Announced");
  return <CampusShell current="/events" banner={<EventsCalendar title={content.title} description={content.description} photo={{ src: "/content/images/gallery/campus-open-air-theatre.webp" }} events={calendar.events} groups={calendar.groups} types={calendar.types} opens={calendar.opens} />}>
    {spotlight && <article className="campus-spotlight" aria-labelledby="spotlight-title">
      <div className="campus-spotlight-media"><CampusMedia src={spotlight.image} alt={spotlight.imageAlt} fit={spotlight.imageFit} sizes="(max-width: 900px) 90vw, 40vw" label={spotlight.title} /></div>
      <div className="campus-spotlight-copy">
        <div className="campus-card-meta"><span className="campus-eyebrow">Next on the calendar</span><StatusBadge status={spotlight.status} /></div>
        <h2 id="spotlight-title">{spotlight.title}</h2>
        <p>{spotlight.description}</p>
        <ul className="campus-meta campus-meta-inline">
          {spotlight.date && <li><CalendarIcon /><span><b>When</b>{spotlight.date}</span></li>}
        </ul>
        <a className="campus-button" href={spotlight.href} rel="noopener noreferrer">{spotlight.linkLabel}<ExternalIcon /></a>
      </div>
    </article>}
  </CampusShell>;
}
