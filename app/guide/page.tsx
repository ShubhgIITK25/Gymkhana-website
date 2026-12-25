import type { Metadata } from "next";
import Link from "next/link";
import { CampusShell, CampusSectionTitle } from "@/components/campus-shell";
import { CampusList, type CampusEntry } from "@/components/campus-list";
import { ArrowIcon, ExternalIcon, LifebuoyIcon, ChatIcon } from "@/components/icons";
import content from "@/content/guide/content.json";

export const metadata: Metadata = { title: "Freshers’ & Student Guide" };

const external = (href: string) => /^https?:/.test(href);

export default function Page() {
  const items = content.items as CampusEntry[];
  return <CampusShell current="/guide" title={content.title} eyebrow="Your starting point at IITK" description={content.description} image="/content/images/gallery/campus-hall-3-gate.webp" imageAlt="People with bags and a suitcase at the blue gatehouse of Hall of Residence III" cta={{ label: "Start the checklist", href: "#first-steps" }}
    stats={[{ value: content.checklist.length, label: "First steps" }, { value: items.length, label: "Services covered" }]}>
    <div className="campus-guide-layout" id="first-steps">
      <div className="campus-guide-intro"><CampusSectionTitle eyebrow="Settle in" title="Your first few steps" description="Keep the essentials close. Expand a step to see where to go." /></div>
      <ol className="campus-checklist">{content.checklist.map((step, index) => <li key={step.title}><details open={index === 0}>
        <summary><span className="campus-step-number" aria-hidden="true">{index + 1}</span><span>{step.title}</span></summary>
        <div className="campus-step-body"><p>{step.text}</p>
          {external(step.href) ? <a href={step.href} rel="noopener noreferrer">{step.label}<ExternalIcon /></a> : <Link href={step.href}>{step.label}<ArrowIcon /></Link>}
        </div>
      </details></li>)}</ol>
    </div>
    <CampusSectionTitle eyebrow="Keep these bookmarked" title="The right resource, in one place" />
    <CampusList items={items} searchLabel="Search student resources" />
    <div className="campus-support">
      <div><LifebuoyIcon /><div><h2>Need support?</h2><p>Doctors, counsellors and the Gymkhana can all help. In an emergency, call the Health Centre on 0512-259-7222.</p></div></div>
      <div className="campus-support-links"><Link href="/services/health-centre"><b>Health Centre</b><span>Timings, doctors and the ambulance</span><ArrowIcon /></Link><Link href="/services/wellbeing"><b>Counselling and wellbeing</b><span>Free, confidential help</span><ArrowIcon /></Link><Link href="/grievances"><b><ChatIcon /> Talk to the Gymkhana</b><span>Share feedback or raise a concern</span><ArrowIcon /></Link></div>
    </div>
  </CampusShell>;
}
