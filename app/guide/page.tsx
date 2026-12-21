import type { Metadata } from "next";
import Link from "next/link";
import { CampusShell, CampusOpening, CampusSectionTitle } from "@/components/campus-shell";
import { CampusList, type CampusEntry } from "@/components/campus-list";
import { ArrowIcon, ExternalIcon, LifebuoyIcon, ChatIcon } from "@/components/icons";
import content from "@/content/guide/content.json";

export const metadata: Metadata = { title: "Freshers’ & Student Guide" };

const external = (href: string) => /^https?:/.test(href);

export default function Page() {
  const items = content.items as CampusEntry[];
  return <CampusShell current="/guide" opening={
    <CampusOpening variant="guide" title={content.title} description={content.description}
      meta={<span>{content.checklist.length} first steps · {items.length} official resources</span>}>
      <a className="campus-open-link" href="#first-steps">Start with the first steps<ArrowIcon /></a>
    </CampusOpening>
  }>
    <div className="campus-guide-layout" id="first-steps">
      <div className="campus-guide-intro"><CampusSectionTitle title="Your first few steps" description="Expand a step for the official page that covers it." /></div>
      <ol className="campus-checklist">{content.checklist.map((step, index) => <li key={step.title}><details open={index === 0}>
        <summary><span className="campus-step-number" aria-hidden="true">{index + 1}</span><span>{step.title}</span></summary>
        <div className="campus-step-body"><p>{step.text}</p>
          {external(step.href) ? <a href={step.href} rel="noopener noreferrer">{step.label}<ExternalIcon /></a> : <Link href={step.href}>{step.label}<ArrowIcon /></Link>}
        </div>
      </details></li>)}</ol>
    </div>
    <CampusSectionTitle id="resources" title="Official resources" description="Bookmark the pages you will need again." />
    <CampusList items={items} searchLabel="Search student resources" />
    <div className="campus-support">
      <div><LifebuoyIcon /><div><h2>Need support?</h2><p>Current emergency contacts and support options live on the institute’s official pages.</p></div></div>
      <div className="campus-support-links"><a href="https://iitk.ac.in/hc/" rel="noopener noreferrer"><b>Health Centre</b><span>Healthcare services and contacts</span><ExternalIcon /></a><a href="https://iitk.ac.in/cmhw/pages/emergency" rel="noopener noreferrer"><b>Wellbeing emergency support</b><span>Counselling and crisis resources</span><ExternalIcon /></a><Link href="/grievances"><b><ChatIcon /> Talk to the Gymkhana</b><span>Share feedback or raise a concern</span><ArrowIcon /></Link></div>
    </div>
  </CampusShell>;
}
