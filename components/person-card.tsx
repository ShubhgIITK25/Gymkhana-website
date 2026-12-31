import { Avatar } from "@/components/avatar";
import { MailIcon, PhoneLineIcon } from "@/components/icons";

export type Person = { id?: string; image?: string; name: string; role: string; /** Full form of a shortened role, shown on hover */ roleTitle?: string; email?: string; phone?: string; note?: string; links?: readonly { label: string; href: string }[] };

const tel = (value: string) => `tel:${value.replace(/[^\d+]/g, "")}`;

/** The standard person card: photo (or avatar) on the left, details on the right. */
export function PersonCard({ person }: { person: Person }) {
  return <article className="person-card">
    <Avatar id={person.id ?? person.name} name={person.name} image={person.image} shape="card" sizes="112px" />
    <div className="person-card-body">
      <h3>{person.name}</h3>
      <p className="person-card-role">{person.role}</p>
      {person.note && <p className="person-card-note">{person.note}</p>}
      {(person.email || person.phone || (person.links?.length ?? 0) > 0) && <p className="person-card-contact">
        {person.email && <a href={`mailto:${person.email}`}>{person.email}</a>}
        {person.phone && <a href={tel(person.phone)}>{person.phone}</a>}
        {person.links && person.links.length > 0 && <span className="person-card-links">{person.links.map(link => <a key={link.label} href={link.href} aria-label={`${link.label}, ${person.name} (opens another site)`} rel="noopener noreferrer">{link.label}</a>)}</span>}
      </p>}
    </div>
  </article>;
}

export function PersonGrid({ people }: { people: readonly Person[] }) {
  return <ul className="person-grid">{people.map(person => <li key={`${person.role}-${person.name}`}><PersonCard person={person} /></li>)}</ul>;
}

/** Black cards: the photo fades into the name, the post and the contact icons. An empty name makes a placeholder, and a missing phone or email a dimmed icon. */
export function PortraitGrid({ people }: { people: readonly Person[] }) {
  return <ul className="portrait-grid">{people.map(person => <li key={`${person.role}-${person.name}`} className="portrait-card" data-empty={person.name ? undefined : ""}>
    <Avatar id={person.id ?? person.name} name={person.name || person.role} image={person.image} sizes="(max-width: 700px) 50vw, 17rem" />
    <h3>{person.name || "To be updated"}</h3>
    <p title={person.roleTitle}>{person.role}</p>
    <div className="portrait-contact">
      {person.phone ? <a href={tel(person.phone)} aria-label={`Call ${person.name}, ${person.phone}`} title={person.phone}><PhoneLineIcon /></a> : <span><PhoneLineIcon /></span>}
      {person.email ? <a href={`mailto:${person.email}`} aria-label={`Email ${person.name}, ${person.email}`} title={person.email}><MailIcon /></a> : <span><MailIcon /></span>}
    </div>
  </li>)}</ul>;
}

/** Single-holder positions: the position is the heading, the card under it names the person. */
export function PositionGrid({ holders, large }: { holders: readonly { id: string; name: string; title: string; unit: string; note?: string }[]; large?: boolean }) {
  return <ul className="position-grid" data-large={large ? "" : undefined}>{holders.map(holder => <li key={holder.id} className="position">
    <h3 className="position-title">{holder.title}</h3>
    <PersonCard person={{ id: holder.id, name: holder.name, role: holder.unit, note: holder.note }} />
  </li>)}</ul>;
}
