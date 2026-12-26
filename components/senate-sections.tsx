import Link from "next/link";
import { CampusSectionTitle } from "@/components/campus-shell";
import { DownloadIcon } from "@/components/icons";
import { PersonCard } from "@/components/person-card";
import { SenateRecords } from "@/components/senate-records";
import { officerById } from "@/lib/office-holders";
import { announcements, committees, longDate, meetingRules, nomineeBodies, officerDuties, records, type Committee, type NomineeBody } from "@/lib/senate";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const senateContents = [
  ["role", "Role"], ["announcements", "Meeting announcements"], ["senators", "Senators"], ["committees", "Councils and committees"],
  ["nominees", "Academic Senate nominees"], ["records", "Agendas and minutes"], ["documents", "Governing documents"],
] as const;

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
  return <div className="bodies-more senate-block" id="announcements">
    <CampusSectionTitle eyebrow="" title="Meeting announcements" />
    {announcements.length === 0
      ? <div className="campus-note"><div><b>No meeting is announced right now</b><p>Notices of Senate sessions will appear here.</p></div></div>
      : <ul className="senate-records">{announcements.map(item => <li key={`${item.date}-${item.title}`}>
        <div><b>{item.title}</b><span>{[longDate(item.date), item.time, item.venue].filter(Boolean).join(" · ")}</span></div>
        {item.file && <a href={`${base}${item.file}`} download>Agenda<DownloadIcon /></a>}
      </li>)}</ul>}
    <ul className="svc-list">{meetingRules.map(rule => <li key={rule}>{rule}</li>)}</ul>
  </div>;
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
  return <div className="bodies-more senate-block" id="committees">
    <CampusSectionTitle eyebrow="" title="Standing councils and committees" description="Open one to see who is on it. Seats without a name are filled by election or nomination, and those names are not listed yet." />
    {([["council", "Standing councils"], ["committee", "Standing committees"]] as const).map(([kind, heading]) => <section key={kind} aria-labelledby={`senate-${kind}`}>
      <h3 id={`senate-${kind}`} className="position-title">{heading}</h3>
      <div className="svc-faqs senate-list">{committees.filter(committee => committee.kind === kind).map(committee => <CommitteePanel key={committee.id} committee={committee} />)}</div>
    </section>)}
  </div>;
}

function NomineeTable({ body }: { body: NomineeBody }) {
  const byDept = body.members.some(member => member.dept);
  const byLevel = body.members.some(member => member.level);
  const columns = 1 + Number(byDept) + Number(byLevel);
  return <table className="svc-table" data-wide={columns > 2 || undefined}>
    <caption className="sr-only">Student nominees to {body.short}</caption>
    <thead><tr><th scope="col">Name</th>{byDept && <th scope="col">Department</th>}{byLevel && <th scope="col">Programme</th>}</tr></thead>
    <tbody>{body.members.map(member => <tr key={`${member.name}-${member.dept}-${member.level}`}>
      <th scope="row">{member.name}</th>
      {byDept && <td data-label="Department">{member.dept}</td>}
      {byLevel && <td data-label="Programme">{member.level}</td>}
    </tr>)}</tbody>
  </table>;
}

export function Nominees() {
  return <div className="bodies-more senate-block" id="nominees">
    <CampusSectionTitle eyebrow="" title="Nominees to Academic Senate committees" description="Students who sit on the standing committees of the Institute’s Academic Senate, and on the committees of each department." />
    <div className="svc-faqs senate-list">{nomineeBodies.map(body => <details key={body.id} id={body.id}>
      <summary><span>{body.short}: {body.name}</span><small>{body.members.length ? `${body.members.length} listed, ${body.year}` : "Not listed yet"}</small></summary>
      <div className="senate-panel">
        <p>{body.about}</p>
        <p><strong>Student seats:</strong> {body.seats}.</p>
        {body.note && <p className="svc-note">{body.note}</p>}
        {body.members.length > 0 ? <NomineeTable body={body} /> : <p className="svc-note">We have not found a published list of the current nominees.</p>}
      </div>
    </details>)}</div>
  </div>;
}

export function Records() {
  return <div className="bodies-more senate-block" id="records">
    <CampusSectionTitle eyebrow="" title="Agendas, minutes and resolutions" description="The public record of the Senate’s meetings." />
    <SenateRecords records={records} />
  </div>;
}

const documents = [
  { title: "Constitution of the Students’ Gymkhana", text: "The text on this site is an older edition, so some committee names differ.", href: "/constitution/full-text" },
  { title: "Appendix I: Rules and Procedures", text: "How the Students’ Senate meets and works.", href: "/constitution/appendix-1" },
  { title: "Appendix II: Financial rules", text: "Rules for the Gymkhana’s money.", href: "/constitution/appendix-2" },
  { title: "Senate Manual", text: "The Institute’s Academic Senate and its committees.", href: "/constitution/senate-manual" },
  { title: "Past office bearers", text: "Archive of earlier Gymkhana leaders.", href: "/archive" },
];

export function GoverningDocuments() {
  return <div className="bodies-more senate-block" id="documents">
    <CampusSectionTitle eyebrow="" title="Governing documents and archives" />
    <ul className="svc-rows">{documents.map(item => <li key={item.href}><Link href={item.href}><b>{item.title}</b><span>{item.text}</span><em>Open</em></Link></li>)}</ul>
  </div>;
}
