import type { Metadata } from "next";
import Link from "next/link";
import { CampusShell, CampusOpening, CampusSectionTitle } from "@/components/campus-shell";
import { CampusList, type CampusEntry } from "@/components/campus-list";
import { ArrowIcon } from "@/components/icons";
import content from "@/content/initiatives/content.json";

export const metadata: Metadata = { title: "Gymkhana Initiatives" };

const steps = [
  { title: "Pick a cause", text: "Start with the programme closest to what you care about: teaching, community service or wellbeing." },
  { title: "Reach the team", text: "Use the programme’s own page to find how to volunteer and when the next session or call for volunteers is." },
  { title: "Show up, steadily", text: "Small, regular contributions matter most. Start with one commitment you can keep." },
];

export default function Page() {
  const items = content.items as CampusEntry[];
  const areas = new Set(items.map(item => item.category)).size;
  return <CampusShell current="/initiatives" opening={
    <CampusOpening variant="initiatives" title={content.title} description={content.description}
      meta={<span>{items.length} programmes across {areas} focus areas</span>} />
  }>
    <CampusSectionTitle id="programmes" title="The programmes" description={content.notice} />
    <CampusList items={items} searchLabel="Search initiatives" columns={2} />
    <div className="campus-steps">
      <CampusSectionTitle title="How to start" />
      <ol>{steps.map((step, index) => <li key={step.title}><span aria-hidden="true">{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
    </div>
    <div className="campus-feature-band campus-cta-band"><div><h2>Have an idea for campus?</h2><p>Share a suggestion or raise a concern with the Gymkhana through Grievances &amp; feedback.</p></div><Link className="campus-button" href="/grievances">Grievances &amp; feedback<ArrowIcon /></Link></div>
  </CampusShell>;
}
