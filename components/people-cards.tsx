/* eslint-disable @next/next/no-img-element -- plain images, as on the home page */
import { file, type Member, type SiteLink } from "@/lib/snt";

/** A link to another site. */
export const External = ({ link, children }: { link: SiteLink; children?: React.ReactNode }) =>
  <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}{children}<span className="u-hidden"> (opens another site)</span></a>;

/** Photo, post, name, email and profiles. A person without a photo gets their initials. */
function Person({ person, heading: Heading = "h3" }: { person: Member; heading?: "h3" | "h4" | "h5" }) {
  const initials = person.name.split(" ").map(word => word[0]).join("").slice(0, 2);
  return <article className={`sa-person${person.open ? " sa-person--open" : ""}`}>
    {person.open
      ? <span className="sa-person__photo sa-person__photo--none" aria-hidden="true"><svg viewBox="0 0 80 100"><circle cx="40" cy="40" r="17" /><path d="M8 100c0-22 14-36 32-36s32 14 32 36z" /></svg></span>
      : person.photo
      ? <img className="sa-person__photo" src={file(person.photo)} alt="" width={320} height={400} loading="lazy" />
      : <span className="sa-person__photo sa-person__photo--none" aria-hidden="true">{initials}</span>}
    <div className="sa-person__body">
      {person.post && <span className="sa-person__post">{person.post}</span>}
      <Heading className="sa-person__name">{person.name}</Heading>
      {person.note && <span className="sa-person__note">{person.note}</span>}
      {person.email && <a className="sa-person__email" href={`mailto:${person.email}`}>{person.email}</a>}
      {person.links && <ul className="sa-person__links" role="list">{person.links.map(link => <li key={link.label}><External link={link}><span className="u-hidden">, {person.name}</span></External></li>)}</ul>}
    </div>
  </article>;
}

/** A grid of people cards. Used on the council and About pages. */
export const People = ({ people, className = "", heading, slide = false }: { people: readonly Member[]; className?: string; heading?: "h3" | "h4" | "h5"; slide?: boolean }) =>
  <ul className={`sa-people ${className}`} role="list">{people.map(person => <li key={`${person.name}-${person.post}-${person.note}`} className={slide ? "animate animate--slide-in" : undefined}><Person person={person} heading={heading} /></li>)}</ul>;
