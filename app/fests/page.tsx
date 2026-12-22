import type { Metadata } from "next";
import { CampusShell, CampusSectionTitle } from "@/components/campus-shell";
import { CampusList, type CampusEntry } from "@/components/campus-list";
import content from "@/content/fests/content.json";

export const metadata: Metadata = { title: "Fests & Flagships" };

export default function Page() {
  const items = content.items as CampusEntry[];
  return <CampusShell current="/fests" title={content.title} eyebrow="The big campus occasions" description={content.description} image="/content/images/gallery/antaragni-concert.jpg" imageAlt="A night concert on a floodlit open-air stage in front of a large crowd" imageCredit={{ text: "Vineethkuruvath · CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/File:POTF_IITK.JPG" }} cta={{ label: "Meet the festivals", href: "#flagships" }}
    stats={[{ value: items.length, label: "Flagship festivals" }, { value: new Set(items.map(item => item.category)).size, label: "Fields: culture, technology, sport" }]}>
    <CampusSectionTitle id="flagships" eyebrow="The flagships" title="Find your festival" description="Three different ways to experience the energy of campus. Dates and access details belong to each organizer’s current edition." />
    <CampusList items={items} kind="feature" searchLabel="Search festivals" />
    <div className="campus-feature-band">
      <CampusSectionTitle eyebrow="Before you go" title="Make the most of it" />
      <ol className="campus-tip-grid">{content.tips.map((tip, index) => <li key={tip.title}><span aria-hidden="true">{index + 1}</span><h3>{tip.title}</h3><p>{tip.text}</p></li>)}</ol>
    </div>
  </CampusShell>;
}
