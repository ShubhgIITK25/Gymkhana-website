import type { Metadata } from "next";
import { CampusShell, CampusOpening, CampusSectionTitle } from "@/components/campus-shell";
import { CampusList, type CampusEntry } from "@/components/campus-list";
import { CampusMedia, StatusBadge } from "@/components/campus-media";
import { CalendarIcon, ExternalIcon } from "@/components/icons";
import content from "@/content/events/content.json";

export const metadata: Metadata = { title: "Events" };

const verified = new Date(content.verifiedOn).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function Page() {
  const items = content.items as CampusEntry[];
  const spotlight = items.find(item => item.status === "Announced");
  return <CampusShell current="/events" opening={
    <CampusOpening variant="events" title={content.title} description={content.description}
      meta={<><span>Dates checked {verified}</span>{spotlight && <a href="#agenda">Next up: {spotlight.title}</a>}</>} />
  }>
    {spotlight && <article className="campus-spotlight" aria-labelledby="spotlight-title">
      <div className="campus-spotlight-media"><CampusMedia src={spotlight.image} alt={spotlight.imageAlt} fit={spotlight.imageFit} sizes="(max-width: 900px) 90vw, 42vw" label={spotlight.title} /></div>
      <div className="campus-spotlight-copy">
        <div className="campus-card-meta"><span className="campus-category">Next on the calendar</span><StatusBadge status={spotlight.status} /></div>
        <h2 id="spotlight-title">{spotlight.title}</h2>
        <p>{spotlight.description}</p>
        <ul className="campus-meta campus-meta-inline">
          {spotlight.date && <li><CalendarIcon /><span><b>When</b>{spotlight.date}</span></li>}
        </ul>
        <a className="campus-button" href={spotlight.href} rel="noopener noreferrer">{spotlight.linkLabel}<ExternalIcon /></a>
      </div>
    </article>}
    <CampusSectionTitle id="agenda" title="The campus agenda" description={content.notice} />
    <CampusList items={items} kind="events" searchLabel="Search events" showStatusFilter />
  </CampusShell>;
}
