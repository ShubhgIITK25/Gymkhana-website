import type { Metadata } from "next";
import Link from "next/link";
import { CampusShell, CampusSectionTitle } from "@/components/campus-shell";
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
  return <CampusShell current="/initiatives" title={content.title} eyebrow="A campus that gives back" description={content.description} image="/content/images/gallery/campus-kadim-diwan.webp" imageAlt="A stepped fountain between flower beds in front of the H. R. Kadim Diwan Building" cta={{ label: "Explore programmes", href: "#programmes" }}
    stats={[{ value: items.length, label: "Programmes" }, { value: new Set(items.map(item => item.category)).size, label: "Focus areas" }]}>
    <CampusSectionTitle id="programmes" eyebrow="People making a difference" title="Give time, or ask for support" description={content.notice} />
    <CampusList items={items} searchLabel="Search initiatives" columns={2} />
    <div className="campus-steps">
      <CampusSectionTitle eyebrow="Getting involved" title="From curiosity to contribution" />
      <ol>{steps.map((step, index) => <li key={step.title}><span aria-hidden="true">{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
    </div>
    <div className="campus-feature-band campus-cta-band"><div><span className="campus-eyebrow">An idea for a better campus?</span><h2>Start a conversation.</h2><p>Share a suggestion or raise a concern with the Gymkhana through the Support &amp; Contact section.</p></div><Link className="campus-button" href="/grievances">Grievances &amp; feedback<ArrowIcon /></Link></div>
  </CampusShell>;
}
