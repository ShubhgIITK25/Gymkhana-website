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
  return <CampusShell current="/guide" title={content.title} eyebrow="Your starting point at IITK" description={content.description} image="/content/images/gallery/halls.jpg" imageAlt="IIT Kanpur halls of residence" cta={{ label: "Start the checklist", href: "#first-steps" }}
    stats={[{ value: content.checklist.length, label: "First steps" }, { value: items.length, label: "Official resources" }]}>
    <div className="campus-guide-layout" id="first-steps">
      <div className="campus-guide-intro"><CampusSectionTitle eyebrow="Settle in" title="Your first few steps" description="Keep the essentials close. Expand a step for the right official resource." /></div>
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
      <div><LifebuoyIcon /><div><h2>Need support?</h2><p>Find current emergency contacts and support options directly on the institute’s official pages.</p></div></div>
      <div className="campus-support-links"><a href="https://iitk.ac.in/hc/" rel="noopener noreferrer"><b>Health Centre</b><span>Healthcare services and contacts</span><ExternalIcon /></a><a href="https://iitk.ac.in/cmhw/pages/emergency" rel="noopener noreferrer"><b>Wellbeing emergency support</b><span>Counselling and crisis resources</span><ExternalIcon /></a><Link href="/grievances"><b><ChatIcon /> Talk to the Gymkhana</b><span>Share feedback or raise a concern</span><ArrowIcon /></Link></div>
    </div>
  </CampusShell>;
}
