import Link from "next/link";
import { Avatar } from "@/components/avatar";
import { BodiesShell } from "@/components/bodies-shell";
import { ExternalIcon } from "@/components/icons";
import gov from "@/content/governance/content.json";
import sup from "@/content/support/content.json";
import homeContent from "@/content/home/content.json";
import { bodies, cells, councils } from "@/lib/bodies";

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

function InfoHead({ title, description, id }: { title: string; description?: string; id?: string }) {
  return <header className="info-head" id={id}><h2>{title}</h2>{description && <p>{description}</p>}</header>;
}

function Note({ title, children }: { title: string; children: React.ReactNode }) {
  return <aside className="info-note"><b>{title}</b><p>{children}</p></aside>;
}

function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return <p className="info-source">Source: <Ext href={href}>{children}</Ext></p>;
}

type IndexItem = { title: string; text?: string; href: string; label?: string };

/** An editorial contents list: numbered, hairline-separated rows. */
function InfoIndex({ items }: { items: readonly IndexItem[] }) {
  return <ol className="info-index">
    {items.map((item, index) => {
      const ext = isExternal(item.href);
      const inner = <>
        <span className="info-index-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <span className="info-index-body"><b>{item.title}</b>{item.text && <span>{item.text}</span>}</span>
        <span className="info-index-tail">{item.label ?? (ext ? <ExternalIcon /> : <span aria-hidden="true">→</span>)}</span>
      </>;
      return <li key={item.href + item.title}>{ext
        ? <a href={item.href} rel="noopener noreferrer">{inner}<span className="sr-only"> (opens another site)</span></a>
        : <Link href={item.href}>{inner}</Link>}</li>;
    })}
  </ol>;
}

/** A masthead roster: name, role, and a photo or initial when one exists. */
function People({ people }: { people: readonly { id?: string; name: string; role: string }[] }) {
  return <ul className="info-roster">
    {people.map(person => <li key={person.role + person.name} className={person.id ? "has-avatar" : undefined}>
      {person.id && <Avatar id={person.id} name={person.name} shape="round" sizes="56px" />}
      <b className="info-roster-name">{person.name}</b>
      <span className="info-roster-role">{person.role}</span>
    </li>)}
  </ul>;
}

export function GovernanceHub() {
  return <BodiesShell title="How the Gymkhana is run" description="The students’ government, its Senate, its offices and the rules it follows." tabs={govTabs} crumbs={[{ label: "Home", href: "/" }, { label: "Governance" }]} image="/content/images/campus/kelkar-library.jpg" imageAlt="The P. K. Kelkar Library at IIT Kanpur">
    <div className="info-block">
      <InfoHead title="Find an office or a document" description="Six places to start: what the Gymkhana is, who leads it, and the rules it follows." />
      <InfoIndex items={[
        { title: "About the Gymkhana", text: "What it is, when it began and how it is organised.", href: "/about" },
        { title: "Students’ Senate", text: "The main legislative and advisory body.", href: "/senate" },
        { title: "Office bearers", text: "The President, the Senate chairperson and the council General Secretaries.", href: "/office-bearers" },
        { title: "Constitution and rules", text: "The constitution, its appendices, institute statutes and the forms the Gymkhana uses.", href: "/constitution" },
        { title: "Faculty and administration", text: "The Dean of Student Affairs office and the desks it runs.", href: "/administration" },
        { title: "Elections", text: "The Election Commission and what is published about the process.", href: "/elections" },
      ]} />
    </div>
  </BodiesShell>;
}

export function AboutPage() {
  return <BodiesShell title="About the Students’ Gymkhana" description={gov.about.text} tabs={govTabs} current="/about" crumbs={govCrumbs("About")}>
    <div className="info-block">
      <InfoHead title="How it is organised" />
      <div className="info-prose">
        <p>A President heads the student body, supported by General Secretaries. {councils.length} councils carry out its work with {cells.length} independent cells, and the Students’ Senate is its legislative and advisory body.</p>
        <p>The councils are <Link href="/snt">Science &amp; Technology</Link>, <Link href="/anc">Academics &amp; Career</Link>, <Link href="/mnc">Media &amp; Cultural</Link> and <Link href="/gns">Games &amp; Sports</Link>. They look after {bodies.clubs.length} clubs, societies, teams and wings that we could confirm.</p>
        <p>The Gymkhana also stages three festivals: {gov.about.festivals.map((fest, index) => <span key={fest.name}>{index > 0 && (index === gov.about.festivals.length - 1 ? " and " : ", ")}<Ext href={fest.href}>{fest.name}</Ext></span>)}.</p>
      </div>
      <Source href={gov.about.source}>Students’ Gymkhana, IIT Kanpur</Source>
    </div>
    <div className="info-block">
      <InfoHead title="Where the work happens" description="Each council and cell keeps its own page." />
      <InfoIndex items={[
        { title: "Councils", text: "See each council and its clubs.", href: "/councils" },
        { title: "Independent cells", text: "Welfare, enterprise, journalism, outreach, policy and elections.", href: "/cells" },
      ]} />
    </div>
  </BodiesShell>;
}

export function SenatePage() {
  return <BodiesShell title="Students’ Senate" description="The main legislative and advisory body of the Students’ Gymkhana." tabs={govTabs} current="/senate" crumbs={govCrumbs("Students’ Senate")}>
    <div className="info-block">
      <InfoHead title="What it does" />
      <div className="info-columns">
        <dl className="info-facts">
          <div><dt>Chairperson</dt><dd>{gov.representatives.apex[1].name}</dd></div>
          <div><dt>Rules</dt><dd><Ext href={gov.constitution.documents[1].href}>Appendix I: Rules and Procedures</Ext></dd></div>
        </dl>
        <div className="info-prose">
          <p>It is made up of the executives and the senators elected from the general body of students. An older Gymkhana page counts 29 members: 5 executives and 24 senators.</p>
          <p className="info-source">The member count comes from an older, undated Gymkhana page. The chairperson is from the current institute page, which shows no term.</p>
          <Source href={gov.senate.source}>Students’ Senate, IIT Kanpur</Source>
        </div>
      </div>
    </div>
    <div className="info-block">
      <Note title="Meetings and minutes">We found no published meeting minutes or senator list on the pages we could reach.</Note>
    </div>
  </BodiesShell>;
}

export function CoshaPage() {
  return <BodiesShell title="COSHA" description="COSHA is listed under Hall Management on the Dean of Student Affairs page." tabs={govTabs} current="/cosha" crumbs={govCrumbs("COSHA")}>
    <div className="info-block">
      <Note title="What we could confirm">The DoSA page lists COSHA under Hall Management and links to a page on the Gymkhana’s student site. We could not open that page, so we don’t describe what COSHA does or who is in it.</Note>
    </div>
    <div className="info-block">
      <InfoHead title="Where to look" />
      <InfoIndex items={[
        { title: "COSHA on the student site", text: "The page the DoSA site links to.", href: "http://students.iitk.ac.in/ss/home/cosha-2/" },
        { title: "Hall management at DoSA", text: "Hall affairs, wardens and the Council of Wardens.", href: "https://www.iitk.ac.in/dosa/" },
      ]} />
    </div>
  </BodiesShell>;
}

export function PresidentsOfficePage() {
  const president = gov.representatives.apex[0] as { id: string; name: string; role: string };
  return <BodiesShell title="The President’s Office" description="The President heads the Students’ Gymkhana, with the General Secretaries of the councils." tabs={govTabs} current="/presidents-office" crumbs={govCrumbs("President’s Office")}>
    <div className="info-president">
      <figure className="info-president-figure">
        <Avatar id={president.id} name={president.name} shape="portrait" sizes="(max-width: 900px) 60vw, 20rem" />
        <figcaption><b>{president.name}</b><span>President</span></figcaption>
      </figure>
      <div className="info-president-copy">
        <blockquote>
          <p>“{homeContent.presidentQuote}”</p>
          <p>{homeContent.presidentBody}</p>
        </blockquote>
        <p className="info-source">The quote above is placeholder copy from the home page, not a statement supplied by the President.</p>
        <p className="info-source">The name is from the institute’s Students’ Gymkhana page, which shows no term.</p>
      </div>
    </div>
    <div className="info-block">
      <Note title="Not published yet">We found no page describing the President’s portfolio holders or committees.</Note>
    </div>
  </BodiesShell>;
}

export function OfficeBearersPage() {
  const reps = gov.representatives;
  return <BodiesShell title="Office bearers" description="The students who lead the Gymkhana, as listed on the institute’s Students’ Gymkhana page." tabs={govTabs} current="/office-bearers" crumbs={govCrumbs("Office bearers")}>
    <div className="info-block">
      <InfoHead title="Apex executives" />
      <People people={reps.apex} />
    </div>
    <div className="info-block">
      <InfoHead title="Council General Secretaries" />
      <People people={reps.councils} />
    </div>
    <div className="info-block">
      <Note title="What is not listed">{reps.note} We found no published list of cell heads or hall representatives, and no photos, terms or contact details.</Note>
    </div>
    <div className="info-block">
      <p className="info-after">Looking for earlier years? See the <Link href="/archive">past office bearers archive</Link>.</p>
      <Source href={reps.source}>Students’ Gymkhana, IIT Kanpur</Source>
    </div>
  </BodiesShell>;
}

export function ArchivePage() {
  return <BodiesShell title="Past office bearers" description="Earlier Gymkhana leaders, kept so the record is not lost." tabs={govTabs} crumbs={govCrumbs("Archive")}>
    {gov.archive.map(entry => <div key={entry.year} className="info-block">
      <InfoHead title={entry.year} description={entry.note} />
      <People people={entry.people} />
      <Source href={entry.source}>Archived Gymkhana page</Source>
    </div>)}
    <div className="info-block">
      <Note title="Other years">We found no published list for any other year. Each year is added here once it is confirmed.</Note>
    </div>
  </BodiesShell>;
}

export function ElectionsPage() {
  const commission = cells.find(cell => cell.slug === "election-commission")!;
  return <BodiesShell title="Elections" description="The Gymkhana elects its leaders and senators. The Election Commission runs the process." tabs={govTabs} current="/elections" crumbs={govCrumbs("Elections")}>
    <div className="info-block">
      <InfoHead title="Who runs them" />
      <div className="info-prose">
        <p>{commission.description}</p>
        <p><Link className="info-more" href={`/cells/${commission.slug}`}>About the Election Commission <span aria-hidden="true">→</span></Link></p>
      </div>
    </div>
    <div className="info-block">
      <Note title="Schedules, candidates, manifestos and results">None of this is published on the institute pages we could reach, and we found no description of eligibility or the code of conduct. The constitution is the place to check. We could not read its text.</Note>
    </div>
    <div className="info-block">
      <InfoHead title="Related pages" />
      <InfoIndex items={[
        { title: "The constitution", text: "The rules the elections follow.", href: "/constitution" },
        { title: "Office bearers", text: "Who holds office now, as listed by the institute.", href: "/office-bearers" },
      ]} />
    </div>
  </BodiesShell>;
}

export function ConstitutionPage() {
  const c = gov.constitution;
  return <BodiesShell title="Constitution and rules" description="The documents that set out how the Gymkhana and the Institute’s rules work." tabs={govTabs} current="/constitution" crumbs={govCrumbs("Constitution")}>
    <div className="info-block">
      <InfoHead title="The preamble" />
      <blockquote className="info-quote">“{c.preamble}”</blockquote>
      <Source href={c.source}>Constitution of the Students’ Gymkhana</Source>
    </div>
    <div className="info-block">
      <InfoHead title="Documents" description="These open on the institute’s own site. We have not reproduced their text here." />
      <InfoIndex items={c.documents.map(doc => ({ title: doc.title, text: doc.text, href: doc.href }))} />
    </div>
    <div className="info-block">
      <InfoHead title="Gymkhana forms" description="DoSA publishes these forms for the Gymkhana and the festivals." />
      <ol className="info-forms">{c.formNames.map(name => <li key={name}>{name}</li>)}</ol>
      <p><a className="info-more" href={c.formsIndex} rel="noopener noreferrer">Open the forms page<ExternalIcon /><span className="sr-only"> (opens another site)</span></a></p>
    </div>
    <div className="info-block">
      <Note title="Not found">We found no club-formation or recognition guidelines and no election code of conduct on the pages we could reach.</Note>
    </div>
  </BodiesShell>;
}

export function AdministrationPage() {
  const a = gov.administration;
  return <BodiesShell title="Faculty advisors and administration" description="The Dean of Student Affairs office looks after student life, halls and the Gymkhana’s paperwork." tabs={govTabs} current="/administration" crumbs={govCrumbs("Administration")}>
    <div className="info-block">
      <InfoHead title="Student affairs office" description="The DoSA page lists these officeholders without a date. Confirm before you rely on a name." />
      <ul className="info-contacts">{a.people.map(person => <li key={person.role + person.name}>
        <Avatar id={person.id} name={person.name} shape="round" sizes="56px" />
        <b>{person.role}</b><span className="info-name">{person.name}</span>
        <a href={`mailto:${person.email}`}>{person.email}</a>
        <span className="info-numbers"><a href={tel(person.phone)}>{person.phone}</a></span>
      </li>)}</ul>
      <Source href={a.source}>Dean of Student Affairs, IIT Kanpur</Source>
    </div>
    <div className="info-block">
      <InfoHead title="Academic affairs office" description={a.doaa.note} />
      <People people={a.doaa.people} />
      <Source href={a.doaa.source}>Dean of Academic Affairs, IIT Kanpur</Source>
    </div>
    <div className="info-block">
      <InfoHead title="Call the right desk" description="Numbers from the DoSA contact page." />
      <ul className="info-rows">{a.queries.map(row => <li key={row.topic}><span>{row.topic}</span><b>{row.phone}</b></li>)}</ul>
      <Source href={a.queriesSource}>DoSA contact us</Source>
    </div>
    <div className="info-block">
      <InfoHead title="Ombudsperson, appeals and rules" />
      <div className="info-prose"><p>{a.ombudsman}</p></div>
      <InfoIndex items={a.docs.map(doc => ({ title: doc.title, text: "PDF or page on the institute’s site.", href: doc.href }))} />
    </div>
    <div className="info-block">
      <Note title="Faculty advisors">We found no list of the Gymkhana’s faculty advisors or council advisors on the pages we could reach.</Note>
    </div>
  </BodiesShell>;
}

export function HallOfFamePage({ view }: { view: "hub" | "awards" | "inter-iit" | "general" }) {
  const h = gov.hall;
  const titles = { hub: "Hall of fame", awards: "Awards and honours", "inter-iit": "Inter-IIT achievements", general: "General Championship" } as const;
  const current = view === "hub" ? "/hall-of-fame" : view === "awards" ? "/hall-of-fame/awards" : view === "inter-iit" ? "/hall-of-fame/inter-iit" : "/hall-of-fame/general-championship";
  const descriptions = { hub: "Students recognised for sport, study and service.", awards: "Awards the institute lists for students.", "inter-iit": "How IIT Kanpur’s teams have done at the Inter-IIT meets.", general: "The overall Inter-IIT sports title." } as const;
  return <BodiesShell title={titles[view]} description={descriptions[view]} tabs={hallTabs} current={current} crumbs={[{ label: "Home", href: "/" }, { label: "Hall of fame", href: "/hall-of-fame" }, ...(view === "hub" ? [] : [{ label: titles[view] }])]}>
    {view === "hub" && <div className="info-block">
      <InfoHead title="Three collections" />
      <InfoIndex items={[
        { title: "Awards and honours", text: `Institute Blues awardees (${h.blues.awardees.length}) and the convocation medals.`, href: "/hall-of-fame/awards" },
        { title: "Inter-IIT achievements", text: "Results we could confirm, with their sources.", href: "/hall-of-fame/inter-iit" },
        { title: "General Championship", text: "What is known and what is missing.", href: "/hall-of-fame/general-championship" },
      ]} />
    </div>}
    {view === "awards" && <>
      <div className="info-block">
        <InfoHead title="Institute Blues awardees" description={h.blues.note} />
        <ul className="info-rows">{h.blues.awardees.map(([name, year]) => <li key={`${name}${year}`}><span>{name}</span><b>{year}</b></li>)}</ul>
        <Source href={h.blues.source}>Institute Blues awardees, IIT Kanpur</Source>
      </div>
      <div className="info-block">
        <InfoHead title="Convocation medals" description="Awarded to students at convocation. The institute publishes the lists as PDFs." />
        <InfoIndex items={h.convocation.map(item => ({ title: item.title, text: "PDF from the Dean of Academic Affairs.", href: item.href }))} />
        <Source href={h.convocationSource}>Awards and medals, DOAA</Source>
      </div>
      <div className="info-block">
        <InfoHead title="Student awards and honours" />
        <InfoIndex items={[{ title: h.honours.title, text: "The institute’s running list of student congratulations.", href: h.honours.href }]} />
      </div>
    </>}
    {view === "inter-iit" && <>
      <div className="info-block">
        <InfoHead title="Results we could confirm" />
        <ul className="info-rows">{h.badminton.map(item => <li key={item.text}><span>{item.text}</span><b>Badminton</b></li>)}</ul>
        <Source href={h.badminton[0].source}>IIT Kanpur badminton</Source>
      </div>
      <div className="info-block">
        <Note title="Other sports">We found no Inter-IIT results for any other sport. Results are added here once the Games &amp; Sports Council supplies them.</Note>
      </div>
    </>}
    {view === "general" && <div className="info-block">
      <Note title="No results found">We found no General Championship results, years or positions on the institute pages we could reach.</Note>
    </div>}
  </BodiesShell>;
}

function ContactList({ items, emphasis }: { items: readonly { name: string; detail: string; numbers: readonly string[]; email?: string; note?: string; source: string }[]; emphasis?: boolean }) {
  return <ul className={emphasis ? "info-contacts info-contacts-emergency" : "info-contacts"}>{items.map(item => <li key={item.name}>
    <b>{item.name}</b>{item.detail && <span>{item.detail}</span>}
    <span className="info-numbers">{item.numbers.map(number => <a key={number} href={tel(number)}>{number}</a>)}</span>
    {item.email && <a href={`mailto:${item.email}`}>{item.email}</a>}
    {item.note && <small>{item.note}</small>}
    <small><Ext href={item.source}>Source</Ext></small>
  </li>)}</ul>;
}

export function ContactPage() {
  return <BodiesShell title="Contacts and helplines" description="In an emergency, call the Health Centre or the security control room first. Numbers are copied from IIT Kanpur’s pages." tabs={supportTabs} current="/contact" crumbs={[{ label: "Home", href: "/" }, { label: "Support" }, { label: "Contact" }]} cta={{ label: "Emergency numbers", href: "#emergency" }}>
    <div className="info-block">
      <InfoHead id="emergency" title="Emergency" />
      <ContactList items={sup.emergency} emphasis />
    </div>
    <div className="info-block">
      <InfoHead title="Support and offices" />
      <ContactList items={sup.support} />
    </div>
    <div className="info-block">
      <InfoHead title="Committees" />
      <ul className="info-contacts">{sup.pending.map(item => <li key={item.name}>
        <b>{item.name}</b><span>{item.text}</span>
        <Ext href={item.href}>{item.label}</Ext>
      </li>)}</ul>
    </div>
    <div className="info-block">
      <Note title="Check before you rely on a number">Institute pages sometimes disagree. We note where they do. Some offices list their lines differently.</Note>
    </div>
    <div className="info-block">
      <p className="info-after">Looking for a DoSA desk by topic? See <Link href="/administration">administration</Link>.</p>
    </div>
  </BodiesShell>;
}

export function GrievancesPage() {
  return <BodiesShell title="Grievances and feedback" description="Pick the office that handles your concern. This site does not collect complaints itself." tabs={supportTabs} current="/grievances" crumbs={[{ label: "Home", href: "/" }, { label: "Support" }, { label: "Grievances" }]}>
    <div className="info-block">
      <InfoHead title="Where to take it" />
      <InfoIndex items={sup.routes} />
    </div>
    <div className="info-block">
      <Note title="Gymkhana feedback and mess or hostel complaints">We found no published Gymkhana feedback form and no mess or hostel complaint route. Until the Gymkhana sets one up, write to your hall office or the DoSA contacts on the <Link href="/administration">administration page</Link>.</Note>
    </div>
    <div className="info-block">
      <p className="info-after">If someone is in danger, call the numbers on the <Link href="/contact">emergency list</Link>.</p>
    </div>
  </BodiesShell>;
}

export function LoginPage() {
  return <BodiesShell title="Student login" description="This site has no sign-in yet, so there is nothing to log in to here." tabs={[]} crumbs={[{ label: "Home", href: "/" }, { label: "Student login" }]}>
    <div className="info-block">
      <InfoHead title="Use the institute’s own portals" description="Never type your institute password into a page you reached from a message. Open these by hand." />
      <InfoIndex items={[
        { title: "Webmail", text: "Institute email.", href: "https://webmail.iitk.ac.in/" },
        { title: "Student portal", text: "Academic services.", href: "https://students.iitk.ac.in/" },
        { title: "P. K. Kelkar Library", text: "Catalogue and electronic resources.", href: "https://www.iitk.ac.in/pkklib/" },
      ]} />
    </div>
  </BodiesShell>;
}

export function WebTeamPage() {
  return <BodiesShell title="About this website" description="Spot something wrong or out of date? This is how the pages are kept." tabs={[]} crumbs={[{ label: "Home", href: "/" }, { label: "Web team" }]}>
    <div className="info-block">
      <InfoHead title="How it works" />
      <div className="info-prose">
        <p>Councils, clubs, cells, events, contacts and offices live in plain data files, not in the page code.</p>
        <p>Where a club’s council was inferred, or institute pages list a number differently, the page says so. Placeholder text is labelled too.</p>
      </div>
    </div>
    <div className="info-block">
      <Note title="Report a mistake">The web team’s contact has not been set up. Until it is, tell the Gymkhana, naming the page and the correct source.</Note>
    </div>
  </BodiesShell>;
}
