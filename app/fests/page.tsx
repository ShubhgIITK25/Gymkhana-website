import type { Metadata } from "next";
import { CampusShell, CampusOpening, CampusSectionTitle } from "@/components/campus-shell";
import { CampusList, type CampusEntry } from "@/components/campus-list";
import content from "@/content/fests/content.json";

export const metadata: Metadata = { title: "Fests & Flagships" };

const verified = new Date(content.verifiedOn).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function Page() {
  const items = content.items as CampusEntry[];
  return <CampusShell current="/fests" opening={
    <CampusOpening variant="fests" title={content.title} description={content.description}
      meta={<span>Dates checked {verified}</span>}
      aside={<ol className="campus-open-index">{items.map(item => <li key={item.id}><a href="#flagships"><span>{item.category}</span><b>{item.title}</b></a></li>)}</ol>} />
  }>
    <CampusSectionTitle id="flagships" title="The three flagships" description="Each festival belongs to its own organising team. Dates and access details are the current edition’s call." />
    <CampusList items={items} kind="feature" searchLabel="Search festivals" />
    <div className="campus-feature-band">
      <CampusSectionTitle title="Before you go" description="Three things worth sorting out before the first event." />
      <ol className="campus-tip-grid">{content.tips.map((tip, index) => <li key={tip.title}><span aria-hidden="true">{index + 1}</span><h3>{tip.title}</h3><p>{tip.text}</p></li>)}</ol>
    </div>
  </CampusShell>;
}
