import Link from "next/link";
import Image from "next/image";
import { BodiesShell } from "@/components/bodies-shell";
import { CampusSectionTitle } from "@/components/campus-shell";
import { ExternalIcon } from "@/components/icons";
import gov from "@/content/governance/content.json";
import sup from "@/content/support/content.json";
import homeContent from "@/content/home/content.json";
import { bodies, cells, councils } from "@/lib/bodies";

const date = (value: string) => new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const checked = date(gov.verifiedOn);
const tel = (value: string) => `tel:${value.replace(/[^\d+]/g, "")}`;
const isExternal = (href: string) => /^https?:/.test(href);

const govTabs = [
  { label: "About", href: "/about" }, { label: "Students’ Senate", href: "/senate" }, { label: "COSHA", href: "/cosha" },
  { label: "President’s Office", href: "/presidents-office" }, { label: "Office bearers", href: "/office-bearers" },
  { label: "Administration", href: "/administration" }, { label: "Constitution", href: "/constitution" }, { label: "Elections", href: "/elections" },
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
function Gap({ title = "Not available yet", children }: { title?: string; children: React.ReactNode }) {
  return <div className="campus-note"><div><span>{title}</span><p>{children}</p></div><small>Checked {checked}</small></div>;
}
function Source({ href, label }: { href: string; label?: string }) {
  return <p className="bodies-source">Source: <Ext href={href}>{label ?? new URL(href).hostname}</Ext>. Checked {checked}.</p>;
}
function LinkCards({ items }: { items: readonly { title: string; text: string; href: string; label?: string }[] }) {
  return <ul className="bodies-cells">{items.map(item => <li key={item.title}><Smart href={item.href}><b>{item.title}</b><span>{item.text}</span>{item.label && <em>{item.label}</em>}</Smart></li>)}</ul>;
}
function People({ people }: { people: readonly { name: string; role: string }[] }) {
  return <ul className="info-people">{people.map(person => <li key={person.role + person.name}><b>{person.name}</b><span>{person.role}</span></li>)}</ul>;
}

export function GovernanceHub() {
  return <BodiesShell title="How the Gymkhana is run" description="The students’ government, its Senate, its offices and the rules it follows." tabs={govTabs} crumbs={[{ label: "Home", href: "/" }, { label: "Governance" }]} image="/images/kelkar-library.jpg" imageAlt="The P. K. Kelkar Library at IIT Kanpur">
    <CampusSectionTitle eyebrow="" title="Find an office or a document" />
    <LinkCards items={[
      { title: "About the Gymkhana", text: "What it is, when it began and how it is organised.", href: "/about", label: "Read more" },
      { title: "Students’ Senate", text: "The legislative and advisory body.", href: "/senate", label: "Read more" },
      { title: "Office bearers", text: "The President, the Senate chairperson and council General Secretaries.", href: "/office-bearers", label: "See the list" },
      { title: "Constitution and rules", text: "The constitution, its appendices and the forms the Gymkhana uses.", href: "/constitution", label: "Open documents" },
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
        <p>The councils are <Link href="/snt">Science &amp; Technology</Link>, <Link href="/anc">Academics &amp; Career</Link>, <Link href="/mnc">Media &amp; Cultural</Link> and <Link href="/gns">Games &amp; Sports</Link>. They look after {bodies.clubs.length} clubs, societies, hobby groups and teams that we could confirm.</p>
        <p>The Gymkhana also stages three festivals: {gov.about.festivals.map((fest, index) => <span key={fest.name}>{index > 0 && (index === gov.about.festivals.length - 1 ? " and " : ", ")}<Ext href={fest.href}>{fest.name}</Ext></span>)}.</p>
        <Source href={gov.about.source} />
      </div>
    </div>
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Go further" /><LinkCards items={[{ title: "Councils", text: "See each council and its clubs.", href: "/councils", label: "All councils" }, { title: "Independent cells", text: "Welfare, enterprise, journalism, outreach, policy and elections.", href: "/cells", label: "All cells" }]} /></div>
  </BodiesShell>;
}

export function SenatePage() {
  return <BodiesShell title="Students’ Senate" description={gov.senate.text} tabs={govTabs} current="/senate" crumbs={govCrumbs("Students’ Senate")} stats={[{ value: gov.representatives.apex[1].name, label: "Chairperson" }]}>
    <div className="bodies-detail">
      <dl className="bodies-facts"><div><dt>Chairperson</dt><dd>{gov.representatives.apex[1].name}</dd></div><div><dt>Rules</dt><dd><Ext href={gov.constitution.documents[1].href}>Appendix I: Rules and Procedures</Ext></dd></div></dl>
      <div className="bodies-detail-copy"><h2>What it does</h2><p>It is the Gymkhana’s main legislative and advisory body. Its rules and procedures are in Appendix I of the Gymkhana constitution.</p><p className="bodies-source">The member count comes from an older, undated Gymkhana page. The chairperson is from the current institute page, which shows no term.</p><Source href={gov.senate.source} /></div>
    </div>
    <Gap title="Meetings and minutes">We found no published meeting minutes or senator list on the pages we could reach.</Gap>
  </BodiesShell>;
}

export function CoshaPage() {
  return <BodiesShell title="COSHA" description="COSHA is listed under Hall Management on the Dean of Student Affairs page." tabs={govTabs} current="/cosha" crumbs={govCrumbs("COSHA")}>
    <Gap title="What we could confirm">The DoSA page lists COSHA under Hall Management and links to a page on the Gymkhana’s student site. We could not open that page, so we don’t describe what COSHA does or who is in it.</Gap>
    <LinkCards items={[{ title: "COSHA on the student site", text: "The page the DoSA site links to.", href: "http://students.iitk.ac.in/ss/home/cosha-2/", label: "Open COSHA page" }, { title: "Hall management at DoSA", text: "Hall affairs, wardens and the Council of Wardens.", href: "https://www.iitk.ac.in/dosa/", label: "Open DoSA page" }]} />
    <Source href="https://www.iitk.ac.in/dosa/" />
  </BodiesShell>;
}

export function PresidentsOfficePage() {
  const president = gov.representatives.apex[0];
  return <BodiesShell title="The President’s Office" description="The President heads the Students’ Gymkhana, with the General Secretaries of the councils." tabs={govTabs} current="/presidents-office" crumbs={govCrumbs("President’s Office")}>
    <div className="info-president">
      <Image src={homeContent.presidentImage} alt="Illustration of the Students’ Gymkhana president" width={720} height={840} />
      <div><p className="info-name">{president.name}</p><p className="bodies-source">President, as listed on the institute’s Students’ Gymkhana page. No term is shown.</p>
        <blockquote><p>“{homeContent.presidentQuote}”</p><p>{homeContent.presidentBody}</p></blockquote>
        <p className="bodies-source">This message is sample text. The President’s own words will replace it.</p></div>
    </div>
    <Gap title="Not published yet">We found no page describing the President’s portfolio holders or committees. Add them to <code>content/governance/content.json</code> when the Gymkhana supplies them.</Gap>
    <Source href={gov.representatives.source} />
  </BodiesShell>;
}

export function OfficeBearersPage() {
  const reps = gov.representatives;
  return <BodiesShell title="Office bearers" description="The students who lead the Gymkhana, as listed on the institute’s Students’ Gymkhana page." tabs={govTabs} current="/office-bearers" crumbs={govCrumbs("Office bearers")} stats={[{ value: reps.apex.length + reps.councils.length, label: "People listed" }]}>
    <CampusSectionTitle eyebrow="" title="Apex executives" /><People people={reps.apex} />
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Council General Secretaries" /><People people={reps.councils} /></div>
    <Gap title="Not listed yet">{reps.note} We found no published list of cell heads or hall representatives, and no photos, terms or contact details.</Gap>
    <p className="bodies-source">Looking for earlier years? See the <Link href="/archive">archive</Link>. Source: <Ext href={reps.source}>iitk.ac.in</Ext>.</p>
  </BodiesShell>;
}

export function ArchivePage() {
  return <BodiesShell title="Past office bearers" description="Earlier Gymkhana leaders, kept so the record is not lost." tabs={govTabs} crumbs={govCrumbs("Archive")} stats={[{ value: gov.archive.length, label: "Years on record" }]}>
    {gov.archive.map(entry => <div key={entry.year} className="bodies-more"><CampusSectionTitle eyebrow="" title={entry.year} /><People people={entry.people} /><p className="bodies-source">{entry.note}</p><Source href={entry.source} /></div>)}
    <Gap title="Other years">We found no published list for any other year. Add each year to <code>archive</code> in <code>content/governance/content.json</code> as it is confirmed.</Gap>
  </BodiesShell>;
}

export function ElectionsPage() {
  const commission = cells.find(cell => cell.slug === "election-commission")!;
  return <BodiesShell title="Elections" description="The Gymkhana elects its leaders and senators. The Election Commission runs the process." tabs={govTabs} current="/elections" crumbs={govCrumbs("Elections")}>
    <div className="bodies-detail">
      <div className="info-lead"><h2>Who runs them</h2></div>
      <div className="bodies-detail-copy"><p>{commission.description}</p><p><Link className="campus-button" href={`/cells/${commission.slug}`}>About the Election Commission</Link></p></div>
    </div>
    <Gap title="Schedules, candidates, manifestos and results">None of this is published on the institute pages we could reach, and we found no description of eligibility or the code of conduct. The constitution is the place to check. We could not read its text.</Gap>
    <LinkCards items={[{ title: "The constitution", text: "The rules the elections follow.", href: "/constitution", label: "Open documents" }, { title: "Office bearers", text: "Who holds office now, as listed by the institute.", href: "/office-bearers", label: "See the list" }]} />
  </BodiesShell>;
}

export function ConstitutionPage() {
  const c = gov.constitution;
  return <BodiesShell title="Constitution and rules" description="The documents that set out how the Gymkhana and the Institute’s rules work." tabs={govTabs} current="/constitution" crumbs={govCrumbs("Constitution")}>
    <div className="bodies-detail">
      <div className="info-lead"><h2>The preamble</h2></div>
      <div className="bodies-detail-copy"><blockquote className="info-quote">“{c.preamble}”</blockquote><Source href={c.source} /></div>
    </div>
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Documents" description="These open on the institute’s own site. We have not reproduced their text here." /><LinkCards items={c.documents.map(doc => ({ ...doc, label: "Open document" }))} /></div>
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Gymkhana forms" description="DoSA publishes these forms for the Gymkhana and the festivals." />
      <ul className="info-chips">{c.formNames.map(name => <li key={name}>{name}</li>)}</ul><p><a className="campus-button" href={c.formsIndex} rel="noopener noreferrer">Open the forms page<ExternalIcon /></a></p></div>
    <Gap title="Not found">We found no club-formation or recognition guidelines and no election code of conduct on the pages we could reach.</Gap>
  </BodiesShell>;
}

export function AdministrationPage() {
  const a = gov.administration;
  return <BodiesShell title="Faculty advisors and administration" description="The Dean of Student Affairs office looks after student life, halls and the Gymkhana’s paperwork." tabs={govTabs} current="/administration" crumbs={govCrumbs("Administration")} stats={[{ value: a.people.length, label: "Contacts listed" }]}>
    <CampusSectionTitle eyebrow="" title="Student affairs office" />
    <ul className="info-contacts">{a.people.map(person => <li key={person.role + person.name}><b>{person.role}</b><span className="info-name">{person.name}</span><a href={`mailto:${person.email}`}>{person.email}</a><a href={tel(person.phone)}>{person.phone}</a></li>)}</ul>
    <p className="bodies-source">The DoSA page lists these officeholders without a date. Confirm before you rely on a name.</p>
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Call the right desk" /><ul className="info-rows">{a.queries.map(row => <li key={row.topic}><span>{row.topic}</span><b>{row.phone}</b></li>)}</ul><Source href={a.queriesSource} label="DoSA contact page" /></div>
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Ombudsperson, appeals and rules" /><p className="bodies-source">{a.ombudsman}</p><LinkCards items={a.docs.map(doc => ({ title: doc.title, text: "PDF or page on the institute’s site.", href: doc.href, label: "Open" }))} /></div>
    <Gap title="Faculty advisors">We found no list of the Gymkhana’s faculty advisors or council advisors on the pages we could reach.</Gap>
    <Source href={a.source} label="DoSA, IIT Kanpur" />
  </BodiesShell>;
}

export function HallOfFamePage({ view }: { view: "hub" | "awards" | "inter-iit" | "general" }) {
  const h = gov.hall;
  const titles = { hub: "Hall of fame", awards: "Awards and honours", "inter-iit": "Inter-IIT achievements", general: "General Championship" } as const;
  const current = view === "hub" ? "/hall-of-fame" : view === "awards" ? "/hall-of-fame/awards" : view === "inter-iit" ? "/hall-of-fame/inter-iit" : "/hall-of-fame/general-championship";
  const descriptions = { hub: "Students recognised for sport, study and service.", awards: "Awards the institute lists for students.", "inter-iit": "How IIT Kanpur’s teams have done at the Inter-IIT meets.", general: "The overall Inter-IIT sports title." } as const;
  return <BodiesShell title={titles[view]} description={descriptions[view]} tabs={hallTabs} current={current} crumbs={[{ label: "Home", href: "/" }, { label: "Hall of fame", href: "/hall-of-fame" }, ...(view === "hub" ? [] : [{ label: titles[view] }])]}>
    {view === "hub" && <LinkCards items={[
      { title: "Awards and honours", text: `Institute Blues awardees (${h.blues.awardees.length}) and the convocation medals.`, href: "/hall-of-fame/awards", label: "See awards" },
      { title: "Inter-IIT achievements", text: "Results we could confirm, with their sources.", href: "/hall-of-fame/inter-iit", label: "See results" },
      { title: "General Championship", text: "What we know and what is missing.", href: "/hall-of-fame/general-championship", label: "Read more" }]} />}
    {view === "awards" && <>
      <CampusSectionTitle eyebrow="" title="Institute Blues awardees" description={h.blues.note} />
      <ul className="info-rows">{h.blues.awardees.map(([name, year]) => <li key={`${name}${year}`}><span>{name}</span><b>{year}</b></li>)}</ul>
      <Source href={h.blues.source} />
      <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Convocation medals" description="Awarded to students at convocation. The institute publishes the lists as PDFs." /><LinkCards items={h.convocation.map(item => ({ title: item.title, text: "PDF from the Dean of Academic Affairs.", href: item.href, label: "Open list" }))} /><Source href={h.convocationSource} /></div>
      <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Student awards and honours" /><LinkCards items={[{ title: h.honours.title, text: "The institute’s running list of student congratulations.", href: h.honours.href, label: "Open list" }]} /></div>
    </>}
    {view === "inter-iit" && <>
      <CampusSectionTitle eyebrow="" title="Results we could confirm" />
      <ul className="info-rows">{h.badminton.map(item => <li key={item.text}><span>{item.text}</span><b>Badminton</b></li>)}</ul>
      <Source href={h.badminton[0].source} label="Badminton, IIT Kanpur" />
      <Gap title="Other sports">We found no Inter-IIT results for any other sport. Add them to <code>content/governance/content.json</code> once the Games &amp; Sports Council supplies them.</Gap>
    </>}
    {view === "general" && <Gap title="No results found">We found no General Championship results, years or positions on the institute pages we could reach.</Gap>}
  </BodiesShell>;
}

function ContactList({ items }: { items: readonly { name: string; detail: string; numbers: readonly string[]; email?: string; note?: string; source: string }[] }) {
  return <ul className="info-contacts">{items.map(item => <li key={item.name}><b>{item.name}</b>{item.detail && <span>{item.detail}</span>}
    <span className="info-numbers">{item.numbers.map(number => <a key={number} href={tel(number)}>{number}</a>)}</span>
    {item.email && <a href={`mailto:${item.email}`}>{item.email}</a>}
    {item.note && <small>{item.note}</small>}
    <small><Ext href={item.source}>Source</Ext></small></li>)}</ul>;
}

export function ContactPage() {
  return <BodiesShell title="Contacts and helplines" description="In an emergency, call the Health Centre or the security control room first. Numbers are copied from IIT Kanpur’s pages." tabs={supportTabs} current="/contact" crumbs={[{ label: "Home", href: "/" }, { label: "Support" }, { label: "Contact" }]} cta={{ label: "Emergency numbers", href: "#emergency" }}>
    <CampusSectionTitle id="emergency" eyebrow="" title="Emergency" /><ContactList items={sup.emergency} />
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Support and offices" /><ContactList items={sup.support} /></div>
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Committees" />
      <ul className="info-contacts">{sup.pending.map(item => <li key={item.name}><b>{item.name}</b><span>{item.text}</span><Ext href={item.href}>{item.label}</Ext></li>)}</ul></div>
    <Gap title="Check before you rely on a number">Institute pages sometimes disagree. We note where they do. Phone numbers were last compared on {checked}, and some offices list their lines differently.</Gap>
    <p className="bodies-source">Looking for a DoSA desk by topic? See <Link href="/administration">administration</Link>.</p>
  </BodiesShell>;
}

export function GrievancesPage() {
  return <BodiesShell title="Grievances and feedback" description="Pick the office that handles your concern. This site does not collect complaints itself." tabs={supportTabs} current="/grievances" crumbs={[{ label: "Home", href: "/" }, { label: "Support" }, { label: "Grievances" }]}>
    <CampusSectionTitle eyebrow="" title="Where to take it" />
    <LinkCards items={sup.routes} />
    <Gap title="Gymkhana feedback and mess or hostel complaints">We found no published Gymkhana feedback form and no mess or hostel complaint route. Until the Gymkhana sets one up, write to your hall office or the DoSA contacts on the <Link href="/administration">administration page</Link>.</Gap>
    <p className="bodies-source">If someone is in danger, call the numbers on the <Link href="/contact">emergency list</Link>.</p>
  </BodiesShell>;
}

export function LoginPage() {
  return <BodiesShell title="Student login" description="This site has no sign-in yet, so there is nothing to log in to here." tabs={[]} crumbs={[{ label: "Home", href: "/" }, { label: "Student login" }]}>
    <CampusSectionTitle eyebrow="" title="Use the institute’s own portals" description="Never type your institute password into a page you reached from a message. Open these by hand." />
    <LinkCards items={[{ title: "Webmail", text: "Institute email.", href: "https://webmail.iitk.ac.in/", label: "Open Webmail" }, { title: "Student portal", text: "Academic services.", href: "https://students.iitk.ac.in/", label: "Open the portal" }, { title: "P. K. Kelkar Library", text: "Catalogue and electronic resources.", href: "https://www.iitk.ac.in/pkklib/", label: "Open the library" }]} />
  </BodiesShell>;
}

export function WebTeamPage() {
  return <BodiesShell title="About this website" description="Spot something wrong or out of date? This is how the pages are kept." tabs={[]} crumbs={[{ label: "Home", href: "/" }, { label: "Web team" }]}>
    <div className="bodies-detail">
      <div className="info-lead"><h2>How it works</h2></div>
      <div className="bodies-detail-copy"><p>Councils, clubs, cells, events, contacts and offices live in plain data files, not in the page code. Each fact shows its source and the date it was checked.</p><p>Clubs whose council we inferred, numbers that institute pages list differently, and sample text are all labelled on the pages.</p></div>
    </div>
    <Gap title="Report a mistake">The web team’s contact has not been set up. Until it is, tell the Gymkhana, naming the page and the correct source.</Gap>
  </BodiesShell>;
}
