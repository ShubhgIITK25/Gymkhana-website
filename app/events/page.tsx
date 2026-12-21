import type { Metadata } from "next";
import { CampusShell, CampusSectionTitle } from "@/components/campus-shell";
import { CampusList, type CampusEntry } from "@/components/campus-list";
import { CampusMedia, StatusBadge } from "@/components/campus-media";
import { CalendarIcon, ExternalIcon } from "@/components/icons";
import content from "@/content/events/content.json";

export const metadata: Metadata = { title: "Events" };

export default function Page() {
  const items = content.items as CampusEntry[];
  const count = (status: string) => items.filter(item => item.status === status).length;
  const spotlight = items.find(item => item.status === "Announced");
  return <CampusShell current="/events" title={content.title} eyebrow="Go where your interests take you" description={content.description} image="/content/gallery/images/antaragni.jpg" imageAlt="Antaragni festival artwork from IIT Kanpur" imageFit="contain" cta={{ label: "Browse the agenda", href: "#agenda" }}
    stats={[{ value: items.length, label: "Listings" }, { value: count("Announced"), label: "Announced" }, { value: count("Recurring"), label: "Recurring" }, { value: count("Past edition"), label: "Past editions" }]}>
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
    <CampusSectionTitle id="agenda" eyebrow="The campus agenda" title="Find something to be part of" />
    <div className="campus-note"><div><span>Plan with confidence</span><p>{content.notice}</p></div><small>Sources checked {content.verifiedOn}</small></div>
    <CampusList items={items} kind="events" searchLabel="Search events" showStatusFilter />
  </CampusShell>;
}
