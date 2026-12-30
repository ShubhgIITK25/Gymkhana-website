import Image from "next/image";
import { Bold } from "@/components/rich-text";
import { SlideInScripts } from "@/components/home-scripts";
import { ChevronDownIcon } from "@/components/icons";
import { OfficerProfile } from "@/components/officer-profile";
import { SenateAnnouncements } from "@/components/senate-announcements";
import { SenateTabs } from "@/components/senate-navigation";
import { SenateRecords } from "@/components/senate-records";
import { senateOfficers } from "@/lib/holders";
import { officerById } from "@/lib/office-holders";
import { announcements, committees, documents, meetings, nomineeBodies, role, type Committee, type Seat } from "@/lib/senate";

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

export function SenateOfficers() {
  return <section className="senate-band" id="leaders">
    <h2>Office Bearers</h2>
    <div className="senate-officers">
      {senateOfficers.map(officer => <OfficerProfile key={officer.id} officer={officer} />)}
    </div>
  </section>;
}

/** The convener comes first, then the other people who lead the body. */
const isConvener = (role = "") => /^(Ex-officio )?Convener$/.test(role);
const isLead = (role = "") => role.includes("Convener") || role.startsWith("Ex-officio");

/** "General Secretaries (MnC, GnS, SnT)": the General Secretaries share one entry. */
const councilShort: Record<string, string> = { "Media & Culture": "MnC", "Games & Sports": "GnS", "Science & Technology": "SnT", "Academics & Career": "AnC" };
function ExOfficioMembers({ roles }: { roles: string[] }) {
  const prefix = "General Secretary, ";
  const councils = roles.filter(role => role.startsWith(prefix)).map(role => role.slice(prefix.length));
  return <div>
    <dt>Ex-officio Members</dt>
    {roles.filter(role => !role.startsWith(prefix)).map(role => <dd key={role}>{role}</dd>)}
    {councils.length > 0 && <dd>General Secretaries ({councils.map(name => councilShort[name] ?? name).join(", ")})</dd>}
  </div>;
}

function SeatList({ seats }: { seats: Seat[] }) {
  return <ul>{seats.map(({ seat, note }) => <li key={seat}>{seat}{note && <em> ({note})</em>}</li>)}</ul>;
}

/** A post with no holder yet is left out until its name is filled in. */
function CommitteePanel({ committee }: { committee: Committee }) {
  const held = committee.seats.filter(seat => seat.officer)
    .map(seat => ({ role: seat.role ?? "", note: seat.note, name: officerById(seat.officer!)?.name ?? "" }));
  const leads = held.filter(seat => isLead(seat.role)).sort((a, b) => Number(isConvener(b.role)) - Number(isConvener(a.role)));
  const named = leads.filter(lead => lead.name);
  const others = held.filter(seat => !isLead(seat.role));
  const composition = committee.seats.filter(seat => seat.seat);
  return <details className="committee-row" id={committee.id} name="senate-committees">
    <summary>
      <span className="committee-title">
        {committee.kind === "council" && <span className="committee-code">{committee.short}</span>}
        <b>{committee.name}</b>
      </span>
      <span className="committee-about">{committee.about}</span>
      {leads[0]?.name && <span className="committee-lead"><small>{leads[0].role}</small><span>{leads[0].name}</span></span>}
    </summary>
    <div className="committee-drawer"><div className="committee-body">
      <div>
        <h3 className="committee-kicker">Primary Leadership</h3>
        <dl>
          {named.map(lead => <div key={lead.role}><dt>{lead.role}</dt><dd>{lead.name}{lead.note && <small>{lead.note}</small>}</dd></div>)}
          {others.length > 0 && <ExOfficioMembers roles={others.map(seat => seat.role)} />}
        </dl>
      </div>
      <div>
        <div className="committee-block">
          <h3 className="committee-kicker">Composition</h3>
          <SeatList seats={composition} />
        </div>
        {committee.invitees && <div className="committee-block">
          <h3 className="committee-kicker">{committee.invitees.label}</h3>
          <SeatList seats={committee.invitees.seats} />
        </div>}
        {committee.note && <p className="committee-also">{committee.note}</p>}
        {committee.nominees && <a className="committee-nominees" href={`${base}${committee.nominees}`} target="_blank" rel="noopener" aria-label={`Nominees, ${committee.name}`}>Nominees <ExternalArrow /></a>}
      </div>
    </div></div>
  </details>;
}

function NomineeLists({ department }: { department: boolean }) {
  const bodies = nomineeBodies.filter(body => body.department === department);
  return <>
    <h3 className="committee-kicker">{department ? "Departmental Committee Nominees" : "Academic Senate Nominees"}</h3>
    <div className="nominee-rows">
      {bodies.map(body => <a key={body.id} id={body.id} href={body.href} target="_blank" rel="noopener">
        <b>{body.short}</b><span>{body.name}</span><ExternalArrow />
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
      <div className="committee-list" id="senate-council">
        {councils.map(item => <CommitteePanel key={item.id} committee={item} />)}
      </div>
      <div className="committee-list" id="senate-committee">
        {standing.map(item => <CommitteePanel key={item.id} committee={item} />)}
      </div>
      <div className="nominee-columns" id="nominees">
        <div><NomineeLists department={false} /></div>
        <div><NomineeLists department /></div>
      </div>
    </SenateTabs>
  </section>;
}

export function Sessions() {
  return <section className="senate-band" id="sessions">
    <h2>Sessions, Notices &amp; Records</h2>
    <div className="session-layout">
      <SenateAnnouncements items={announcements} />
      <div id="records"><SenateRecords meetings={meetings} /></div>
    </div>
  </section>;
}

export function PdfIcon() {
  return <Image src={`${base}/pdf.svg`} alt="" width={20} height={20} unoptimized />;
}

/** The arrow drawn in the footer. */
export function ExternalArrow() {
  return <svg viewBox="0 0 16 16" aria-hidden="true"><use href="#gymkhana-footer-external-arrow" /></svg>;
}

function GlobeIcon() {
  return <svg className="senate-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21a9 9 0 0 0 8.716-6.747M12 21a9 9 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a9 9 0 0 1 7.843 4.582M12 3a9 9 0 0 0-7.843 4.582m15.686 0A11.95 11.95 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A9 9 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.9 17.9 0 0 1 12 16.5a17.9 17.9 0 0 1-8.716-2.247m0 0A9 9 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
  </svg>;
}

function PdfLabel() {
  return <small>
    <PdfIcon />
    PDF <ExternalArrow />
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
      <a href={featured.href} target="_blank" rel="noopener"><PdfIcon /> Open PDF <ExternalArrow /></a>
    </div>}
    <h3 className="senate-label">Appendices A — H</h3>
    <ul className="senate-docs">{appendices.map(item => {
      const [code, title] = item.title.split(": ", 2);
      const name = <span><span className="senate-appendix-code">{code}</span>{title}</span>;
      return <li key={item.href}>{item.website
        ? <div className="senate-doc">
          {name}
          <a href={item.website} target="_blank" rel="noopener" aria-label={`${title} website`}><small><GlobeIcon /> Website <ExternalArrow /></small></a>
          <a className="senate-doc-pdf" href={item.href} target="_blank" rel="noopener" aria-label={`${title} PDF`}><PdfLabel /></a>
        </div>
        : <a className="senate-doc" href={item.href} target="_blank" rel="noopener">{name}<PdfLabel /></a>}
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
