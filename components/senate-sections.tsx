import Link from "next/link";
import { CampusSectionTitle } from "@/components/campus-shell";
import { DownloadIcon, ExternalIcon } from "@/components/icons";
import { PersonCard } from "@/components/person-card";
import { SenateRecords } from "@/components/senate-records";
import { officerById } from "@/lib/office-holders";
import { announcements, committees, documents, longDate, meetingRules, nomineeBodies, officerDuties, records, role, type Committee } from "@/lib/senate";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** What the Senate is, in a green panel, beside the four things it does. */
export function About({ description, membership }: { description: string; membership: string }) {
  return <section className="senate-band" id="about">
    <CampusSectionTitle eyebrow="" title="About" />
    <div className="senate-about">
      <div className="senate-intro"><p className="senate-lead">{description}</p><p>{membership}</p></div>
      <ul className="senate-functions">{role.functions.map(item => <li key={item.title}>
        <h3 className="position-title">{item.title}</h3>
        <p>{item.text}</p>
      </li>)}</ul>
    </div>
  </section>;
}

export function SenateOfficers() {
  return <ul className="position-grid senate-officers">{officerDuties.map(({ id, duties }) => {
    const officer = officerById(id)!;
    return <li key={id} className="position">
      <h3 className="position-title">{officer.title}</h3>
      <PersonCard person={{ id: officer.id, name: officer.name, role: officer.unit }} />
      <ul className="svc-list">{duties.map(duty => <li key={duty}>{duty}</li>)}</ul>
    </li>;
  })}</ul>;
}

export function Announcements() {
  return <section className="senate-band" id="announcements">
    <CampusSectionTitle eyebrow="" title="Meeting announcements" />
    {announcements.length === 0
      ? <div className="campus-note"><div><b>No meeting is announced right now</b><p>Notices of Senate sessions will appear here.</p></div></div>
      : <ul className="senate-records">{announcements.map(item => <li key={`${item.date}-${item.title}`}>
        <div><b>{item.title}</b><span>{[longDate(item.date), item.time, item.venue].filter(Boolean).join(" · ")}</span></div>
        {item.file && <a href={`${base}${item.file}`} download>Agenda<DownloadIcon /></a>}
      </li>)}</ul>}
    <ul className="svc-list senate-rules">{meetingRules.map(rule => <li key={rule}>{rule}</li>)}</ul>
  </section>;
}

function CommitteePanel({ committee }: { committee: Committee }) {
  const held = committee.seats.filter(seat => seat.officer);
  const other = committee.seats.filter(seat => seat.seat);
  return <details id={committee.id}>
    <summary><span>{committee.name}</span>{committee.short !== committee.name && <small>{committee.short}</small>}</summary>
    <div className="senate-panel">
      <p>{committee.about}</p>
      {held.length > 0 && <dl className="svc-facts">{held.map(seat => <div key={seat.officer}><dt>{seat.role}</dt><dd>{officerById(seat.officer!)?.name}</dd></div>)}</dl>}
      {other.length > 0 && <><p><strong>{held.length ? "Also on it" : "Who is on it"}</strong></p><ul className="svc-list">{other.map(seat => <li key={seat.seat}>{seat.seat}</li>)}</ul></>}
      {committee.note && <p className="svc-note">{committee.note}</p>}
      {committee.href && <p><Link href={committee.href}>More about {committee.short}</Link></p>}
    </div>
  </details>;
}

export function Committees() {
  return <section className="senate-band" id="committees">
    <CampusSectionTitle eyebrow="" title="Standing councils and committees" description="Open one to see who is on it. Seats without a name are filled by election or nomination, and those names are not listed yet." />
    {([["council", "Standing councils"], ["committee", "Standing committees"]] as const).map(([kind, heading]) => <section key={kind} aria-labelledby={`senate-${kind}`}>
      <h3 id={`senate-${kind}`} className="position-title">{heading}</h3>
      <div className="svc-faqs senate-list">{committees.filter(committee => committee.kind === kind).map(committee => <CommitteePanel key={committee.id} committee={committee} />)}</div>
    </section>)}
  </section>;
}

/** Names are not copied here: each row opens the published list. */
export function Nominees() {
  return <section className="senate-band" id="nominees">
    <CampusSectionTitle eyebrow="" title="Nominees to Academic Senate committees" description="Students who sit on the standing committees of the Institute’s Academic Senate, and on the committees of each department." />
    <div className="svc-faqs senate-list">{nomineeBodies.map(body => <a key={body.id} id={body.id} className="senate-link" href={body.href} rel="noopener noreferrer">
      <span>{body.short}: {body.name}</span><small>{body.label}</small><ExternalIcon /><span className="sr-only"> (opens another site)</span>
    </a>)}</div>
  </section>;
}

export function Records() {
  return <section className="senate-band" id="records">
    <CampusSectionTitle eyebrow="" title="Agendas, minutes and resolutions" description="The public record of the Senate’s meetings." />
    <SenateRecords records={records} />
  </section>;
}

function DocumentList({ items }: { items: readonly { title: string; href: string }[] }) {
  return <ul className="senate-docs">{items.map(item => <li key={item.href}>
    <a href={item.href} rel="noopener noreferrer">{item.title}<ExternalIcon /><span className="sr-only"> (opens another site)</span></a>
  </li>)}</ul>;
}

export function GoverningDocuments() {
  return <section className="senate-band" id="documents">
    <CampusSectionTitle eyebrow="" title="Governing documents" />
    <DocumentList items={documents.current} />
    <h3 className="position-title">Older editions</h3>
    <DocumentList items={documents.older} />
  </section>;
}
