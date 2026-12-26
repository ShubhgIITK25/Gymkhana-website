import type { Metadata } from "next";
import { CampusShell, CampusSectionTitle } from "@/components/campus-shell";
import { CampusList, type CampusEntry } from "@/components/campus-list";
import { InterhallEvents } from "@/components/interhall-events";
import { PoolBanners } from "@/components/interhall";
import content from "@/content/fests/content.json";
import interhall from "@/content/events/interhall.json";
import Link from "next/link";

export const metadata: Metadata = { title: "Fests & Flagships" };

export default function Page() {
  const items = content.items as CampusEntry[];
  return <CampusShell current="/fests" title={content.title} eyebrow="The big campus occasions" description={content.description} image="/content/images/gallery/techkriti-stage.jpg" imageAlt="A guitarist seen from behind in warm stage light with a music stand beside him" cta={{ label: "Meet the festivals", href: "#flagships" }}
    stats={[{ value: items.length, label: "Flagship festivals" }, { value: new Set(items.map(item => item.category)).size, label: "Fields: culture, technology, sport" }]}>
    <CampusSectionTitle id="flagships" eyebrow="The flagships" title="Find your festival" description="Three different ways to experience the energy of campus. Dates and access details belong to each organizer’s current edition." />
    <CampusList items={items} kind="feature" searchLabel="Search festivals" />
    <div className="ih">
      <CampusSectionTitle id="interhall" eyebrow="Freshers and GC" title="Interhall events" description={interhall.intro} />
      <InterhallEvents />
      <PoolBanners />
      <p className="ih-more"><Link className="campus-button" href="/events/interhall">Open the Interhall page</Link></p>
    </div>
    <div className="campus-feature-band">
      <CampusSectionTitle eyebrow="Before you go" title="Make the most of it" />
      <ol className="campus-tip-grid">{content.tips.map((tip, index) => <li key={tip.title}><span aria-hidden="true">{index + 1}</span><h3>{tip.title}</h3><p>{tip.text}</p></li>)}</ol>
    </div>
  </CampusShell>;
}
