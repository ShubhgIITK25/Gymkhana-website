import type { Metadata } from "next";
import { CampusShell, CampusSectionTitle } from "@/components/campus-shell";
import { CampusList, type CampusEntry } from "@/components/campus-list";
import { CampusMedia, StatusBadge } from "@/components/campus-media";
import { CalendarIcon, ExternalIcon } from "@/components/icons";
import content from "@/content/events/content.json";
import interhall from "@/content/events/interhall.json";
import { PoolBanners } from "@/components/interhall";
import { InterhallEvents } from "@/components/interhall-events";
import Link from "next/link";

export const metadata: Metadata = { title: "Events" };

export default function Page() {
  const items = content.items as CampusEntry[];
  // The announced edition is shown in the spotlight only, not repeated in the list below it.
  const spotlight = items.find(item => item.status === "Announced");
  const listed = items.filter(item => item !== spotlight);
  const count = (status: string) => listed.filter(item => item.status === status).length;
  return <CampusShell current="/events" title={content.title} eyebrow="Go where your interests take you" description={content.description} image="/content/images/gallery/campus-open-air-theatre.webp" imageAlt="Curved stone seating facing the covered stage of the Open Air Theatre" cta={{ label: "Browse the agenda", href: "#agenda" }}
    stats={[{ value: listed.length, label: "Listings" }, { value: count("Recurring"), label: "Recurring" }, { value: count("Past edition"), label: "Past editions" }]}>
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
    <div className="ih">
      <CampusSectionTitle id="interhall" eyebrow="Freshers and GC" title="Interhall events" description={interhall.intro} />
      <InterhallEvents />
      <PoolBanners />
      <p className="ih-more"><Link className="campus-button" href="/events/interhall">Open the Interhall page</Link></p>
    </div>
    <CampusSectionTitle id="agenda" eyebrow="The campus agenda" title="Find something to be part of" />
    <div className="campus-note"><div><span>Plan with confidence</span><p>{content.notice}</p></div></div>
    <CampusList items={listed} kind="events" searchLabel="Search events" showStatusFilter />
  </CampusShell>;
}
