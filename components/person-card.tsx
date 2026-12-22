import { Avatar } from "@/components/avatar";

export type Person = { id?: string; name: string; role: string; email?: string; phone?: string; website?: string; note?: string };

const tel = (value: string) => `tel:${value.replace(/[^\d+]/g, "")}`;

/** The standard person card: photo (or avatar) on the left, details on the right. */
export function PersonCard({ person }: { person: Person }) {
  return <article className="person-card">
    <Avatar id={person.id ?? person.name} name={person.name} shape="card" sizes="112px" />
    <div className="person-card-body">
      <h3>{person.name}</h3>
      <p className="person-card-role">{person.role}</p>
      {person.note && <p className="person-card-note">{person.note}</p>}
      {(person.email || person.phone || person.website) && <p className="person-card-contact">
        {person.email && <a href={`mailto:${person.email}`}>{person.email}</a>}
        {person.phone && <a href={tel(person.phone)}>{person.phone}</a>}
        {person.website && <a href={person.website} target="_blank" rel="noopener noreferrer">Personal webpage<span className="sr-only"> of {person.name} (opens in a new tab)</span></a>}
      </p>}
    </div>
  </article>;
}

export function PersonGrid({ people }: { people: readonly Person[] }) {
  return <ul className="person-grid">{people.map(person => <li key={`${person.role}-${person.name}`}><PersonCard person={person} /></li>)}</ul>;
}

/** Single-holder positions: the position is the heading, the card under it names the person. */
export function PositionGrid({ holders, large }: { holders: readonly { id: string; name: string; title: string; unit: string; note?: string }[]; large?: boolean }) {
  return <ul className="position-grid" data-large={large ? "" : undefined}>{holders.map(holder => <li key={holder.id} className="position">
    <h3 className="position-title">{holder.title}</h3>
    <PersonCard person={{ id: holder.id, name: holder.name, role: holder.unit, note: holder.note }} />
  </li>)}</ul>;
}
