import Link from "next/link";
import { Avatar } from "@/components/avatar";
import { PersonGrid, PositionGrid } from "@/components/person-card";
import { SenatorList } from "@/components/senator-list";
import { Announcements, Committees, GoverningDocuments, Nominees, Records, SenateOfficers, senateContents } from "@/components/senate-sections";
import { BodiesShell } from "@/components/bodies-shell";
import { CampusSectionTitle } from "@/components/campus-shell";
import { ExternalIcon } from "@/components/icons";
import gov from "@/content/governance/content.json";
import sup from "@/content/support/content.json";
import homeContent from "@/content/home/content.json";
import { bodies, cells, councils } from "@/lib/bodies";
import { checked, longDate, role as senateRole } from "@/lib/senate";
import { batches, groupTitles, leadersOfBody, officerById, officers, officersIn, senators, strength, term } from "@/lib/office-holders";

const tel = (value: string) => `tel:${value.replace(/[^\d+]/g, "")}`;
const isExternal = (href: string) => /^https?:/.test(href);

const govTabs = [
  { label: "About", href: "/about" }, { label: "Students’ Senate", href: "/senate" }, { label: "COSHA", href: "/cosha" },
  { label: "President’s Office", href: "/presidents-office" }, { label: "Office bearers", href: "/office-bearers" },
  { label: "Administration", href: "/administration" }, { label: "Rulebooks", href: "/constitution" }, { label: "Elections", href: "/elections" },
] as const;
const supportTabs = [{ label: "Contact & helplines", href: "/contact" }, { label: "Grievances", href: "/grievances" }] as const;
const hallTabs = [{ label: "Overview", href: "/hall-of-fame" }, { label: "Awards & honours", href: "/hall-of-fame/awards" }, { label: "Inter-IIT", href: "/hall-of-fame/inter-iit" }, { label: "General Championship", href: "/hall-of-fame/general-championship" }] as const;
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
  return <BodiesShell title="How the Gymkhana is run" description="The students’ government, its Senate, its offices and the rules it follows." tabs={govTabs} crumbs={[{ label: "Home", href: "/" }, { label: "Governance" }]} image="/content/images/gallery/campus-red-building.webp" imageAlt="A red-brick campus building with a cyclist and motorcyclists passing in front">
    <CampusSectionTitle eyebrow="" title="Find an office or a document" />
    <LinkCards items={[
      { title: "About the Gymkhana", text: "What it is, when it began and how it is organised.", href: "/about", label: "Read more" },
      { title: "Students’ Senate", text: "The legislative and advisory body.", href: "/senate", label: "Read more" },
      { title: "Office bearers", text: "The President, the Senate chairperson, General Secretaries, conveners and senators.", href: "/office-bearers", label: "See the list" },
      { title: "Rulebooks", text: "The constitution, its appendices and the forms the Gymkhana uses.", href: "/constitution", label: "Open rulebooks" },
      { title: "Faculty and administration", text: "The Dean of Student Affairs office and its contacts.", href: "/administration", label: "See contacts" },
      { title: "Elections", text: "What we know about how the Gymkhana elects its leaders.", href: "/elections", label: "Read more" },
    ]} />
  </BodiesShell>;
}

export function AboutPage() {
  return <BodiesShell title="About the Students’ Gymkhana" description={gov.about.text} tabs={govTabs} current="/about" crumbs={govCrumbs("About")} stats={[{ value: gov.about.established, label: "Established" }, { value: councils.length, label: "Councils" }, { value: cells.length, label: "Cells" }]}>
    <div className="bodies-detail">
      <div className="info-lead"><h2>How it is organised</h2></div>
      <div className="bodies-detail-copy">
        <p>A President heads the student body, supported by General Secretaries. Four councils carry out its work with {cells.length} independent cells, and the Students’ Senate is its legislative and advisory body.</p>
        <p>The councils are <Link href="/snt">Science &amp; Technology</Link>, <Link href="/anc">Academics &amp; Career</Link>, <Link href="/mnc">Media &amp; Cultural</Link> and <Link href="/gns">Games &amp; Sports</Link>. They look after {bodies.clubs.length} clubs, societies, teams and wings that we could confirm.</p>
        <p>The Gymkhana also stages three festivals: {gov.about.festivals.map((fest, index) => <span key={fest.name}>{index > 0 && (index === gov.about.festivals.length - 1 ? " and " : ", ")}<Ext href={fest.href}>{fest.name}</Ext></span>)}.</p>
        
      </div>
    </div>
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Go further" /><LinkCards items={[{ title: "Councils", text: "See each council and its clubs.", href: "/councils", label: "All councils" }, { title: "Independent cells", text: "Welfare, enterprise, journalism, outreach, policy and elections.", href: "/cells", label: "All cells" }]} /></div>
  </BodiesShell>;
}

export function SenatePage() {
  const chair = officerById("senate-chairperson")!;
  const parliamentarian = officerById("senate-parliamentarian")!;
  return <BodiesShell title="Students’ Senate" description={gov.senate.text} tabs={govTabs} current="/senate" crumbs={govCrumbs("Students’ Senate")} stats={[{ value: strength, label: `Members, ${term}` }, { value: senators.length, label: "Senators" }, { value: chair.name, label: "Chairperson" }]}>
    <nav className="svc-contents" aria-label="On this page"><p>On this page</p><ul>{senateContents.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul></nav>
    <div className="bodies-detail bodies-more senate-block" id="role">
      <dl className="bodies-facts"><div><dt>Chairperson</dt><dd>{chair.name}</dd></div><div><dt>Parliamentarian</dt><dd>{parliamentarian.name}</dd></div><div><dt>Rules</dt><dd><Link href={gov.constitution.documents[1].href}>Appendix I: Rules and Procedures</Link></dd></div></dl>
      <div className="bodies-detail-copy"><h2>What it does</h2><p>{senateRole.lead}</p><ul className="svc-list">{senateRole.functions.map(item => <li key={item}>{item}</li>)}</ul><p className="bodies-source">The {term} Senate has {strength} voting members: the President, the General Secretaries, the Senate’s own officers and {senators.length} senators.</p></div>
    </div>
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Who leads the Senate" /><SenateOfficers /></div>
    <Announcements />
    <div className="bodies-more senate-block" id="senators"><CampusSectionTitle eyebrow="" title="Senators" description="Search by name, or filter by programme and batch year." /><SenatorList batches={batches} senators={senators} /></div>
    <Committees />
    <Nominees />
    <Records />
    <GoverningDocuments />
    <p className="bodies-source svc-source">Office holders and senators are from the draft minutes of the Senate’s 1st (Regular) Meeting, {term}. Nominee lists are from the IIT Kanpur Academic Affairs, library and scholarship pages, checked on {longDate(checked)}. Committee membership rules are from the Gymkhana constitution.</p>
  </BodiesShell>;
}

export function CoshaPage() {
  const convener = leadersOfBody("cosha");
  return <BodiesShell title="COSHA" description={`The ${gov.cosha.name} looks after matters that concern every hall of residence.`} tabs={govTabs} current="/cosha" crumbs={govCrumbs("COSHA")}>
    {convener.map(person => <div key={person.id} className="info-president info-convener">
      <Avatar id={person.id} name={person.name} shape="portrait" sizes="(max-width: 900px) 50vw, 20rem" />
      <div><p className="info-name">{person.name}</p><p className="bodies-source">{person.title}, {person.unit}</p>
        <p className="info-role">{gov.cosha.role}</p></div>
    </div>)}
    <div className="svc-section bodies-detail">
      <div className="info-lead"><h2>Who is on it</h2></div>
      <div className="bodies-detail-copy"><ul className="svc-list">{gov.cosha.members.map(item => <li key={item}>{item}</li>)}</ul></div>
    </div>
    <div className="svc-section bodies-detail">
      <div className="info-lead"><h2>How it works</h2></div>
      <div className="bodies-detail-copy"><ul className="svc-list">{gov.cosha.work.map(item => <li key={item}>{item}</li>)}</ul></div>
    </div>
    <div className="svc-section bodies-detail">
      <div className="info-lead"><h2>The halls</h2></div>
      <div className="bodies-detail-copy"><ul className="info-chips">{gov.hallsOfResidence.map(hall => <li key={hall}>{hall}</li>)}</ul></div>
    </div>
    <div className="bodies-more"><LinkCards items={[{ title: "Council of Wardens", text: "The wardens and the hall office for each hall.", href: "/services/council-of-wardens", label: "Find your warden" }, { title: "Rooms, mess charges and refunds", text: "The Dean of Student Affairs desks that handle them.", href: "/services/student-affairs", label: "Find the right desk" }]} /></div>
    <p className="bodies-source">From the <Link href="/constitution/full-text">Gymkhana constitution</Link>, section 4.08, and the Senate’s own COSHA page.</p>
  </BodiesShell>;
}

export function PresidentsOfficePage() {
  const president = officerById("president")!;
  return <BodiesShell title="The President’s Office" description="The President heads the Students’ Gymkhana, with the General Secretaries of the councils." tabs={govTabs} current="/presidents-office" crumbs={govCrumbs("President’s Office")}>
    <div className="info-president">
      <Avatar id={president.id} name={president.name} shape="portrait" sizes="(max-width: 900px) 50vw, 20rem" />
      <div><p className="info-name">{president.name}</p>
        <blockquote><p>“{homeContent.presidentQuote}”</p><p>{homeContent.presidentBody}</p></blockquote></div>
    </div>
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Council General Secretaries" description="They work with the President. Each also has a place on their council’s page." /><PositionGrid holders={officersIn("council")} large /></div>
  </BodiesShell>;
}

export function OfficeBearersPage() {
  return <BodiesShell title="Office bearers" description={`The students who lead the Gymkhana in ${term}.`} tabs={govTabs} current="/office-bearers" crumbs={govCrumbs("Office bearers")} stats={[{ value: officers.length, label: "People listed" }, { value: senators.length, label: "Senators" }]}>
    {(["apex", "council", "senate", "convener"] as const).map((group, index) => <div key={group} className={index ? "bodies-more" : undefined}>
      <CampusSectionTitle eyebrow="" title={groupTitles[group]} />
      <PositionGrid holders={officersIn(group)} large={group === "apex" || group === "council"} />
    </div>)}
    <p className="bodies-source">The {senators.length} senators are on the <Link href="/senate">Senate page</Link>, grouped by batch.</p>
  </BodiesShell>;
}

export function ArchivePage() {
  return <BodiesShell title="Past office bearers" description="Earlier Gymkhana leaders, kept so the record is not lost." tabs={govTabs} crumbs={govCrumbs("Archive")} stats={[{ value: gov.archive.length, label: "Years on record" }]}>
    {gov.archive.map(entry => <div key={entry.year} className="bodies-more"><CampusSectionTitle eyebrow="" title={entry.year} /><People people={entry.people} /></div>)}
  </BodiesShell>;
}

export function ElectionsPage() {
  const commission = cells.find(cell => cell.slug === "election-commission")!;
  return <BodiesShell title="Elections" description="The Gymkhana elects its leaders and senators. The Election Commission runs the process." tabs={govTabs} current="/elections" crumbs={govCrumbs("Elections")}>
    <div className="bodies-detail">
      <div className="info-lead"><h2>Who runs them</h2></div>
      <div className="bodies-detail-copy"><p>{commission.description}</p><p><Link className="campus-button" href={`/cells/${commission.slug}`}>About the Election Commission</Link></p></div>
    </div>
    <LinkCards items={[{ title: "The constitution", text: "The rules the elections follow.", href: "/constitution", label: "Open rulebooks" }, { title: "Office bearers", text: "Who holds office now, as listed by the institute.", href: "/office-bearers", label: "See the list" }]} />
  </BodiesShell>;
}

export function ConstitutionPage() {
  const c = gov.constitution;
  return <BodiesShell title="Rulebooks" description="The documents that set out how the Gymkhana and the Institute’s rules work." tabs={govTabs} current="/constitution" crumbs={govCrumbs("Rulebooks")}>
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
  return <BodiesShell title="Faculty advisors and administration" description="The Dean of Student Affairs office looks after student life, halls and the Gymkhana’s paperwork." tabs={govTabs} current="/administration" crumbs={govCrumbs("Administration")} stats={[{ value: a.people.length, label: "Contacts listed" }]}>
    <CampusSectionTitle eyebrow="" title="Student affairs office" />
    <PersonGrid people={a.people} />
    
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Academic affairs office" /><People people={a.doaa.people} /></div>
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Call the right desk" /><ul className="info-rows">{a.queries.map(row => <li key={row.topic}><span>{row.topic}</span><b>{row.phone}</b></li>)}</ul></div>
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Help from this office" /><LinkCards items={a.docs} /></div>
    
  </BodiesShell>;
}

export function HallOfFamePage({ view }: { view: "hub" | "awards" | "inter-iit" | "general" }) {
  const h = gov.hall;
  const titles = { hub: "Hall of fame", awards: "Awards and honours", "inter-iit": "Inter-IIT achievements", general: "General Championship" } as const;
  const current = view === "hub" ? "/hall-of-fame" : view === "awards" ? "/hall-of-fame/awards" : view === "inter-iit" ? "/hall-of-fame/inter-iit" : "/hall-of-fame/general-championship";
  const descriptions = { hub: "Students recognised for sport, study and service.", awards: "Convocation gold medals since 1965, recent student awards and the Institute Blues.", "inter-iit": "How IIT Kanpur’s teams have done at the Inter-IIT meets.", general: "The overall Inter-IIT sports title." } as const;
  return <BodiesShell title={titles[view]} description={descriptions[view]} tabs={hallTabs} current={current} crumbs={[{ label: "Home", href: "/" }, { label: "Hall of fame", href: "/hall-of-fame" }, ...(view === "hub" ? [] : [{ label: titles[view] }])]}>
    {view === "hub" && <LinkCards items={[
      { title: "Awards and honours", text: "Convocation gold medals, recent student awards and the Institute Blues.", href: "/hall-of-fame/awards", label: "See awards" },
      { title: "Inter-IIT achievements", text: "Results we could confirm, with their sources.", href: "/hall-of-fame/inter-iit", label: "See results" },
      { title: "General Championship", text: "What we know and what is missing.", href: "/hall-of-fame/general-championship", label: "Read more" }]} />}
    {view === "awards" && <>
      <CampusSectionTitle eyebrow="" title="Recent student awards" description="Prizes, fellowships and grants won since July 2026, newest first." />
      <ul className="award-list">{h.honours.items.map(item => <li key={item.name + item.award + item.date}><div><b>{item.name}</b><span>{item.programme}</span></div><div><b>{item.award}</b>{item.where && <span>{item.where}</span>}</div><small>{item.date}</small></li>)}</ul>
      <div className="bodies-more"><CampusSectionTitle eyebrow="" title="President’s Gold Medal" description="Awarded at convocation. The published list runs from 1965 to 2019." />
        <ul className="info-rows medal-list">{h.presidentsGoldMedal.map(([name, year]) => <li key={year}><span>{name}</span><b>{year}</b></li>)}</ul></div>
      <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Director’s Gold Medal" description="Awarded at convocation. The published list runs from 1995 to 2019." />
        <ul className="info-rows medal-list">{h.directorsGoldMedal.map(([name, department, year]) => <li key={`${name}${year}`}><span>{name}<small>{department}</small></span><b>{year}</b></li>)}</ul></div>
      <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Institute Blues awardees" />
        <ul className="info-rows medal-list">{h.blues.awardees.map(([name, year]) => <li key={`${name}${year}`}><span>{name}</span><b>{year}</b></li>)}</ul></div>
      <p className="bodies-source">From the Dean of Academic Affairs and Physical Education pages on the IIT Kanpur website, checked on {h.honours.checked}.</p>
    </>}
    {view === "inter-iit" && <>
      <CampusSectionTitle eyebrow="" title="Results we could confirm" />
      <ul className="info-rows">{h.badminton.map(item => <li key={item.text}><span>{item.text}</span><b>Badminton</b></li>)}</ul>
    </>}
  </BodiesShell>;
}

function ContactList({ items }: { items: readonly { name: string; detail: string; numbers: readonly string[]; email?: string; note?: string; more: string }[] }) {
  return <ul className="info-contacts">{items.map(item => <li key={item.name}><b>{item.name}</b>{item.detail && <span>{item.detail}</span>}
    <span className="info-numbers">{item.numbers.map(number => <a key={number} href={tel(number)}>{number}</a>)}</span>
    {item.email && <a href={`mailto:${item.email}`}>{item.email}</a>}
    <small><Link href={item.more}>More details<span className="sr-only"> about {item.name}</span></Link></small></li>)}</ul>;
}

export function ContactPage() {
  return <BodiesShell title="Contacts and helplines" description="In an emergency, call the Health Centre or the security control room first. Numbers are copied from IIT Kanpur’s pages." tabs={supportTabs} current="/contact" crumbs={[{ label: "Home", href: "/" }, { label: "Support" }, { label: "Contact" }]} cta={{ label: "Emergency numbers", href: "#emergency" }}>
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

export function GrievancesPage() {
  return <BodiesShell title="Grievances and feedback" description="Pick the office that handles your concern. This site does not collect complaints itself." tabs={supportTabs} current="/grievances" crumbs={[{ label: "Home", href: "/" }, { label: "Support" }, { label: "Grievances" }]}>
    <CampusSectionTitle eyebrow="" title="Where to take it" />
    <LinkCards items={sup.routes} />
    <p className="bodies-source">If someone is in danger, call the numbers on the <Link href="/contact">emergency list</Link>.</p>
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
