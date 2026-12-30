import Image from "next/image";
import Link from "next/link";
import { OfficerProfile } from "@/components/officer-profile";
import { PersonGrid } from "@/components/person-card";
import { Bold } from "@/components/rich-text";
import { SlideInScripts } from "@/components/home-scripts";
import { InitiativeScripts } from "@/components/snt-scripts";
import { SenateNavigation } from "@/components/senate-navigation";
import { SenatorList } from "@/components/senator-list";
import { About, Committees, ExternalArrow, GoverningDocuments, Sessions, SenateOfficers } from "@/components/senate-sections";
import { BodiesShell } from "@/components/bodies-shell";
import { CampusSectionTitle } from "@/components/campus-shell";
import { ExternalIcon } from "@/components/icons";
import gov from "@/content/governance/content.json";
import sup from "@/content/support/content.json";
import presidentOffice from "@/content/governance/presidents-office.json";
import { presidentsMembers } from "@/lib/holders";
import { batches, senators } from "@/lib/office-holders";

const tel = (value: string) => `tel:${value.replace(/[^\d+]/g, "")}`;
const isExternal = (href: string) => /^https?:/.test(href);

const govCrumbs = (label: string) => [{ label: "Home", href: "/" }, { label: "Governance", href: "/governance" }, { label }];

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} rel="noopener noreferrer">{children}<ExternalIcon /><span className="sr-only"> (opens another site)</span></a>;
}
function Smart({ href, children }: { href: string; children: React.ReactNode }) {
  return isExternal(href) ? <Ext href={href}>{children}</Ext> : <Link href={href}>{children}</Link>;
}
function LinkCards({ items }: { items: readonly { title: string; text: string; href: string; label?: string }[] }) {
  return <ul className="bodies-cells">{items.map(item => <li key={item.title}><Smart href={item.href}><b>{item.title}</b><span>{item.text}</span>{item.label && <em>{item.label}</em>}</Smart></li>)}</ul>;
}
function People({ people }: { people: readonly { id?: string; name: string; role: string }[] }) {
  return <PersonGrid people={people} />;
}

export function GovernanceHub() {
  return <BodiesShell title="How the Gymkhana is run" description="The students’ government, its Senate, its offices and the rules it follows." crumbs={[{ label: "Home", href: "/" }, { label: "Governance" }]} image="/content/images/gallery/campus-red-building.webp" imageAlt="A red-brick campus building with a cyclist and motorcyclists passing in front">
    <CampusSectionTitle eyebrow="" title="Find an office or a document" />
    <LinkCards items={[
      { title: "About the Gymkhana", text: "What it is, when it began and how it is organised.", href: "/about", label: "Read more" },
      { title: "Students’ Senate", text: "The legislative and advisory body.", href: "/senate", label: "Read more" },
      { title: "Office bearers", text: "The President, the Senate chairperson, General Secretaries, conveners and senators.", href: "/office-bearers", label: "See the list" },
      { title: "Rulebooks", text: "The constitution, its appendices and the forms the Gymkhana uses.", href: "/constitution", label: "Open rulebooks" },
      { title: "Faculty and administration", text: "The Dean of Student Affairs office and its contacts.", href: "/administration", label: "See contacts" },
      { title: "Elections", text: "Run by the Election Commission, on its own website.", href: "https://www.eciitk.com/", label: "Open the website" },
    ]} />
  </BodiesShell>;
}

export function SenatePage() {
  return <BodiesShell title="Students’ Senate" description="" hideBanner>
    <div className="senate-bands">
      <About />
      <SenateNavigation />
      <SenateOfficers />
      <section className="senate-band" id="senators">
        <h2>Elected Senators</h2>
        <SenatorList batches={batches} senators={senators} />
      </section>
      <Committees />
      <Sessions />
      <GoverningDocuments />
    </div>
  </BodiesShell>;
}

export function PresidentsOfficePage() {
  return <BodiesShell title="The President’s Office" description="" hideBanner>
    <div id="office-overview"><div className="senate-bands cosha"><section className="senate-band senate-about">
      <div className="senate-overview">
        <div className="senate-prose">
          <h1>President’s Office</h1>
          {presidentOffice.introduction.text.map(text => <p key={text}><Bold>{text}</Bold></p>)}
        </div>
        <div className="overview-photo animate animate--slide-in">
          <div className="polaroid-picture"><Image src={presidentOffice.introduction.photo.src} alt={presidentOffice.introduction.photo.alt} width={1440} height={810} sizes="(min-width: 1024px) 40vw, 90vw" priority /></div>
        </div>
      </div>
      <SlideInScripts />
    </section></div></div>
    <div className="bodies-more ld" id="office-members"><CampusSectionTitle eyebrow="" title="Office members" />
      <div className="ld-row">{presidentsMembers.map(holder => <OfficerProfile key={holder.id} officer={holder} />)}</div>
    </div>
    <div className="original" id="office-initiatives"><section className="section section--usfgreen section--dark section--gradient-left section--initiatives" aria-labelledby="office-initiatives-title">
      <div className="initiatives__inner">
        <div className="initiatives__header"><h2 className="section__heading" id="office-initiatives-title">Key works and initiatives</h2></div>
        <div className="initiatives__strip">
          <ul className="initiatives__grid" id="initiatives-cards">{presidentOffice.initiatives.map(item => <li className="initiatives__card" key={item.name}>
            <div className="initiatives__image"><Image className="initiatives__photo" src={item.image} alt={item.alt} width={800} height={600} sizes="(min-width: 768px) 24rem, 90vw" style={{ objectPosition: item.focus }} /></div>
            <div className="initiatives__content"><h3 className="initiatives__title">{item.name}</h3><p className="initiatives__summary">{item.description}</p></div>
          </li>)}</ul>
          <div className="initiatives__controls">
            {([[-1, "left", "M19 12H5m6-6-6 6 6 6"], [1, "right", "M5 12h14m-6-6 6 6-6 6"]] as const).map(([step, side, path]) =>
              <button key={side} className="initiatives__control" type="button" data-initiative-step={step} aria-controls="initiatives-cards" aria-label={`Scroll initiatives ${side}`} aria-disabled={step < 0}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} fill="none" stroke="currentColor" strokeWidth="2" /></svg></button>)}
          </div>
        </div>
      </div>
      <InitiativeScripts />
    </section></div>
    <div className="bodies-more" id="institute-committees"><CampusSectionTitle eyebrow="" title="Student nominees" />
      <div className="nominee-rows">{presidentOffice.committees.map(name => <a key={name} href={presidentOffice.source} target="_blank" rel="noopener"><span>{name}</span><ExternalArrow /></a>)}</div>
    </div>
  </BodiesShell>;
}

export function ConstitutionPage() {
  const c = gov.constitution;
  return <BodiesShell title="Rulebooks" description="The documents that set out how the Gymkhana and the Institute’s rules work." crumbs={govCrumbs("Rulebooks")}>
    <div className="bodies-detail">
      <div className="info-lead"><h2>The preamble</h2></div>
      <div className="bodies-detail-copy"><blockquote className="info-quote">“{c.preamble}”</blockquote></div>
    </div>
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Read online" description="Read any of them here, or download the PDF." /><LinkCards items={c.documents.map(doc => ({ ...doc, label: "Read" }))} /></div>
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Gymkhana forms" description="Event approval, bookings and payments, for councils, clubs and festivals." />
      <p><Link className="campus-button" href="/services/gymkhana-forms">See all the forms</Link></p></div>
  </BodiesShell>;
}

export function AdministrationPage() {
  const a = gov.administration;
  return <BodiesShell title="Faculty advisors and administration" description="The Dean of Student Affairs office looks after student life, halls and the Gymkhana’s paperwork." crumbs={govCrumbs("Administration")} stats={[{ value: a.people.length, label: "Student affairs contacts" }]}>
    <CampusSectionTitle eyebrow="" title="Faculty advisors" description="Faculty advisors for the Gymkhana’s councils and cells." />
    <PersonGrid people={a.facultyAdvisors} />
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Student affairs office" /><PersonGrid people={a.people} /></div>
    
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Academic affairs office" /><People people={a.doaa.people} /></div>
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Call the right desk" /><ul className="info-rows">{a.queries.map(row => <li key={row.topic}><span>{row.topic}</span><b>{row.phone}</b></li>)}</ul></div>
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Help from this office" /><LinkCards items={a.docs} /></div>
    
  </BodiesShell>;
}

function ContactList({ items }: { items: readonly { name: string; detail: string; numbers: readonly string[]; email?: string; note?: string; more: string }[] }) {
  return <ul className="info-contacts">{items.map(item => <li key={item.name}><b>{item.name}</b>{item.detail && <span>{item.detail}</span>}
    <span className="info-numbers">{item.numbers.map(number => <a key={number} href={tel(number)}>{number}</a>)}</span>
    {item.email && <a href={`mailto:${item.email}`}>{item.email}</a>}
    <small><Link href={item.more}>More details<span className="sr-only"> about {item.name}</span></Link></small></li>)}</ul>;
}

export function ContactPage() {
  return <BodiesShell title="Contacts and helplines" description="In an emergency, call the Health Centre or the security control room first. Numbers are copied from IIT Kanpur’s pages." crumbs={[{ label: "Home", href: "/" }, { label: "Support" }, { label: "Contact" }]} cta={{ label: "Emergency numbers", href: "#emergency" }}>
    <CampusSectionTitle id="emergency" eyebrow="" title="Emergency" /><ContactList items={sup.emergency} />
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Support and offices" /><ContactList items={sup.support} /></div>
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Committees" />
      <ul className="info-contacts">{sup.pending.map(item => <li key={item.name}><b>{item.name}</b><span>{item.text}</span><Link href={item.href}>{item.label}</Link></li>)}</ul></div>
    <div className="bodies-more"><CampusSectionTitle id="start-here" eyebrow="" title="Start here" />
      <LinkCards items={[
        { href: "/grievances", title: "Raise a concern", text: "Send feedback or a grievance to the Gymkhana." },
        { href: "/guide", title: "Settle in", text: "What to sort out in your first weeks." },
        { href: "/events", title: "See what’s on", text: "Festivals and recurring activities, with their sources." },
        { href: "#emergency", title: "Find a person", text: "Contacts and helplines for students." },
      ]} /></div>
    <p className="bodies-source">Looking for another office? See <Link href="/services">campus services</Link>.</p>
  </BodiesShell>;
}

export function LoginPage() {
  return <BodiesShell title="Student login" description="This site has no sign-in yet, so there is nothing to log in to here." tabs={[]} crumbs={[{ label: "Home", href: "/" }, { label: "Student login" }]}>
    <CampusSectionTitle eyebrow="" title="Where to sign in" description="Each page below gives the address to type. Never enter your institute password on a page you reached from a message." />
    <LinkCards items={[{ title: "Webmail", text: "Where to sign in, and how to set it up on a phone.", href: "/services/webmail", label: "Open your mail" }, { title: "Pingala", text: "Leave, refunds, dues and your personal details.", href: "/services/pingala", label: "How to sign in" }, { title: "Academics", text: "Key dates, and which desk to write to.", href: "/services/academic-affairs", label: "See dates and desks" }, { title: "Library", text: "Opening hours, borrowing and renewals.", href: "/services/library", label: "Use the library" }, { title: "Wi-Fi and accounts", text: "Get connected, or get help when it fails.", href: "/services/computer-centre", label: "Get connected" }]} />
  </BodiesShell>;
}

export function WebTeamPage() {
  return <BodiesShell title="About this website" description="Spot something wrong or out of date? This is how the pages are kept." tabs={[]} crumbs={[{ label: "Home", href: "/" }, { label: "Web team" }]}>
    <div className="bodies-detail">
      <div className="info-lead"><h2>How it works</h2></div>
      <div className="bodies-detail-copy"><p>Councils, clubs, cells, events, contacts and offices live in plain data files, not in the page code.</p><p>Clubs whose council we inferred, numbers that institute pages list differently, and sample text are all labelled on the pages.</p></div>
    </div>
  </BodiesShell>;
}
