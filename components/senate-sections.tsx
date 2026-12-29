import Image from "next/image";
import Link from "next/link";
import { Bold } from "@/components/rich-text";
import { Avatar } from "@/components/avatar";
import { SlideInScripts } from "@/components/home-scripts";
import { ChevronDownIcon, DownloadIcon, ExternalIcon, GitHubIcon, InstagramIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { SenateTabs } from "@/components/senate-navigation";
import { SenateRecords } from "@/components/senate-records";
import { senateOfficers, type Holder } from "@/lib/holders";
import { officerById } from "@/lib/office-holders";
import { announcements, committees, documents, longDate, meetingRules, meetings, nomineeBodies, role, type Committee } from "@/lib/senate";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function About() {
  return <section className="senate-band senate-about" id="about">
    <div className="senate-overview">
      <div className="senate-prose">
        <h1>Students’ Senate</h1>
        <p><Bold>{role.introduction}</Bold></p>
        <p><Bold>{role.representation}</Bold></p>
      </div>
      <div className="overview-photo animate animate--slide-in">
        <div className="polaroid-picture">
          <Image
            src="/content/images/senate-sac-dusk.png"
            alt="Students’ Activity Centre at IIT Kanpur at dusk"
            width={828}
            height={466}
            sizes="(min-width: 1024px) 40vw, 90vw"
          />
        </div>
      </div>
    </div>
    <SlideInScripts />
  </section>;
}

function OfficerProfile({ officer }: { officer: Holder }) {
  const name = officer.name || "To be announced";
  const profiles = [
    { label: "LinkedIn", href: officer.linkedin, Icon: LinkedInIcon },
    { label: "Instagram", href: officer.instagram, Icon: InstagramIcon },
    { label: "GitHub", href: officer.github, Icon: GitHubIcon },
    { label: "Email", href: officer.email && `mailto:${officer.email}`, Icon: MailIcon },
  ];
  return <article className="senate-profile">
    <Avatar id={officer.id ?? officer.post} name={name} image={officer.image} sizes="300px" />
    <div className="senate-profile-body">
      <h3>{name}</h3>
      <p>{officer.post}</p>
      <div className="senate-social">
        {profiles.map(({ label, href, Icon }) => href
          ? <a key={label} href={href} aria-label={`${label} for ${name}`} title={label}><Icon /></a>
          : <span key={label} role="img" aria-label={`${label} unavailable`} title={`${label} unavailable`}><Icon /></span>)}
      </div>
    </div>
  </article>;
}

export function SenateOfficers() {
  return <section className="senate-band" id="leaders">
    <h2>Office Bearers</h2>
    <div className="senate-officers">
      {senateOfficers.map(officer => <OfficerProfile key={officer.id} officer={officer} />)}
    </div>
  </section>;
}

function Announcements() {
  return <div id="announcements">
    <div className="senate-card senate-notice">
      <p className="senate-label">Meeting announcements</p>
      {announcements.length === 0
        ? <><strong>No upcoming meeting listed</strong>
          <p>Latest notice in the archive</p>
          <a href={`#${meetings[0].id}`}>{meetings[0].title} · {longDate(meetings[0].meetingDate)}</a>
          <p>{meetings[0].note}</p>
        </>
        : <ul className="senate-records">{announcements.map(item => <li key={`${item.date}-${item.title}`}>
          <div><b>{item.title}</b><span>{[longDate(item.date), item.time, item.venue].filter(Boolean).join(" · ")}</span></div>
          {item.file && <a href={`${base}${item.file}`} download>Agenda<DownloadIcon /></a>}
        </li>)}</ul>}
    </div>
    <div className="senate-card senate-rules">
      <h3 className="senate-label">How sessions work</h3>
      <ol>{meetingRules.map(rule => <li key={rule}>{rule}</li>)}</ol>
    </div>
  </div>;
}

function CommitteePanel({ committee }: { committee: Committee }) {
  const held = committee.seats.filter(seat => seat.officer);
  const other = committee.seats.filter(seat => seat.seat);
  return <details className="senate-card" id={committee.id}>
    <summary>
      {committee.short !== committee.name && <span>{committee.short} · </span>}
      {committee.name}
    </summary>
    <div className="senate-panel">
      <p>{committee.about}</p>
      {held.length > 0 && <dl className="svc-facts">{held.map(seat => <div key={seat.officer}><dt>{seat.role}</dt><dd>{officerById(seat.officer!)?.name}</dd></div>)}</dl>}
      {other.length > 0 && <><p><strong>{held.length ? "Also on it" : "Who is on it"}</strong></p><ul className="svc-list">{other.map(seat => <li key={seat.seat}>{seat.seat}</li>)}</ul></>}
      {committee.note && <p className="svc-note">{committee.note}</p>}
      {committee.href && <p><Link href={committee.href}>More about {committee.short}</Link></p>}
    </div>
  </details>;
}

function NomineeLists({ department }: { department: boolean }) {
  const bodies = nomineeBodies.filter(body => body.department === department);
  return <>
    <h3>{department ? "Departmental Committee Nominees" : "Academic Senate Nominees"}</h3>
    <div className="senate-nominees">
      {bodies.map(body => <a key={body.id} id={body.id} href={body.href}>
        <b>{body.short}<span><ExternalIcon width={16} height={16} strokeWidth={2.2} /></span></b>
        <p>{body.name}</p>
      </a>)}
    </div>
  </>;
}

export function Committees() {
  const councils = committees.filter(item => item.kind === "council");
  const standing = committees.filter(item => item.kind === "committee");
  return <section className="senate-band" id="committees">
    <h2>Councils, Committees &amp; Nominees</h2>
    <SenateTabs labels={["Standing Councils", "Standing Committees", "Nominees"]}>
      <div className="senate-list" id="senate-council">
        {councils.map(item => <CommitteePanel key={item.id} committee={item} />)}
      </div>
      <div className="senate-list" id="senate-committee">
        {standing.map(item => <CommitteePanel key={item.id} committee={item} />)}
      </div>
      <div id="nominees">
        <NomineeLists department={false} />
        <NomineeLists department />
      </div>
    </SenateTabs>
  </section>;
}

export function Sessions() {
  return <section className="senate-band" id="sessions">
    <p className="senate-label">04 / Public Record</p>
    <h2>Sessions, Notices &amp; Records</h2>
    <div className="senate-sessions">
      <Announcements />
      <div id="records" className="senate-card senate-ledger"><SenateRecords meetings={meetings} /></div>
    </div>
  </section>;
}

function PdfIcon() {
  return <Image src={`${base}/pdf.svg`} alt="" width={20} height={20} unoptimized />;
}

function PdfLabel() {
  return <small>
    <PdfIcon />
    PDF <ExternalIcon />
  </small>;
}

export function GoverningDocuments() {
  const [featured, ...current] = documents.current;
  const appendices = current.filter(item => item.title.startsWith("Appendix "));
  const handbooks = current.filter(item => !item.title.startsWith("Appendix "));
  return <section className="senate-band" id="documents">
    <h2>Governing Documents</h2>
    {featured && <div className="senate-card senate-featured">
      <h3>{featured.title}</h3>
      <a href={featured.href} target="_blank" rel="noopener"><PdfIcon /> Open PDF <ExternalIcon /></a>
    </div>}
    <h3 className="senate-label">Appendices A — H</h3>
    <ul className="senate-docs">{appendices.map(item => {
      const [code, title] = item.title.split(": ", 2);
      return <li key={item.href}>
        <a href={item.href} target="_blank" rel="noopener">
          <span><span className="senate-appendix-code">{code}</span>{title}</span>
          <PdfLabel />
        </a>
      </li>;
    })}</ul>
    <h3 className="senate-label">Handbooks &amp; Hall Governance</h3>
    <div className="senate-handbooks">
      {handbooks.map(item => <a key={item.href} className="senate-card" href={item.href} target="_blank" rel="noopener">
        <b>{item.title}</b><PdfLabel />
      </a>)}
    </div>
    <details className="senate-card senate-archive">
      <summary>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="3" width="20" height="5" rx="1.5" />
          <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M9 12h6" />
        </svg>
        View older editions
        <ChevronDownIcon strokeWidth={1.7} />
      </summary>
      <ul>{documents.older.map(item => <li key={item.href}>
        <a href={item.href} target="_blank" rel="noopener">{item.title}<PdfLabel /></a>
      </li>)}</ul>
    </details>
  </section>;
}
