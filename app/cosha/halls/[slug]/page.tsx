import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CampusMedia } from "@/components/campus-media";
import { halls, hallBySlug, hecTerm } from "@/lib/halls";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return halls.map(hall => ({ slug: hall.id })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const hall = hallBySlug((await params).slug);
  return { title: hall?.heading ?? "Hall of Residence" };
}
export default async function HallPage({ params }: Props) {
  const hall = hallBySlug((await params).slug);
  if (!hall) notFound();
  const president = hall.members.find(person => person.role.toLowerCase().startsWith("president"));
  const committee = hall.members.filter(person => person !== president);
  const groups = Array.from(committee.reduce((map, person) => {
    const people = map.get(person.role) ?? [];
    people.push(person);
    map.set(person.role, people);
    return map;
  }, new Map<string, typeof committee>()).entries());
  const warden = hall.table?.rows.find(row => row[0].includes("in charge"));

  return <div className="campus-page bodies-page hall-page" id="top">
    <a className="skip-link" href="#hall-content">Skip to content</a><SiteHeader />
    <main id="hall-content" className="campus-main"><div className="campus-body hall-body">
      <Link href="/cosha#halls" className="hall-back">← All halls</Link>
      <header className="hall-heading"><h1>{hall.heading}</h1><p>Hall information, student representatives and contacts.</p></header>
      <div className="hall-layout"><nav aria-label="On this page" className="hall-nav"><p>On this page</p>{hall.details && <a href="#about">About the hall</a>}<a href="#hec">Hall Executive Committee</a><a href="#contacts">Wardens &amp; contacts</a></nav>
        <div className="hall-content">{hall.details && <section id="about" className={`hall-section hall-about${hall.details.image ? " hall-about--with-photo" : ""}`}><div><h2>About the hall</h2>{hall.details.description && <p>{hall.details.description}</p>}{hall.details?.website && <a href={hall.details.website}>Read the IIT Kanpur source <span aria-hidden="true">↗</span></a>}</div>{hall.details?.image && <div className="hall-photo"><CampusMedia src={hall.details.image} alt={hall.details.imageAlt ?? ""} focus={hall.details.imageFocus} sizes="(max-width: 750px) calc(100vw - 2.5rem), (max-width: 1680px) 45vw, 720px" /></div>}</section>}
          <section id="hec" className="hall-section"><h2>Hall Executive Committee</h2>{hall.members.length ? <><p>Student representatives for {hecTerm}. <a href="#contacts">Go to hall office and warden contacts</a>.</p>{president && <div className="hall-president"><span>{president.role}</span><strong>{president.name}</strong><div>{president.email && <a href={`mailto:${president.email}`}>{president.email}</a>}{president.phone && <a href={`tel:${president.phone}`}>{president.phone}</a>}</div></div>}{committee.length > 0 && <details className="hall-committee"><summary>View the full committee <span>({committee.length} {committee.length === 1 ? "member" : "members"})</span></summary><div className="hall-people">{groups.map(([role, people]) => <div className="hall-person" key={role}><h3>{role}</h3>{people.map((person, index) => <div className="hall-person-entry" key={`${person.name}-${index}`}><strong>{person.name}</strong>{person.email && <a href={`mailto:${person.email}`}>{person.email}</a>}{person.phone && <a href={`tel:${person.phone}`}>{person.phone}</a>}</div>)}</div>)}</div></details>}{!hall.members.some(person => person.email || person.phone) && <p className="bodies-source">HEC contact details were not supplied. For assistance, contact the <a href="#contacts">hall office</a>.</p>}</> : <p>Current HEC details have not yet been provided for this hall.</p>}</section>
          <section id="contacts" className="hall-section"><h2>Wardens &amp; contacts</h2>{warden && <div className="hall-contact"><h3>Warden-in-Charge</h3><p>{warden[0].replace(", in charge", "")}<br />{warden[1]}<br /><a href={`mailto:${warden[3]}`}>{warden[3]}</a><br /><a href={`tel:${warden[2].replace(/[^\d+]/g, "")}`}>{warden[2]}</a></p></div>}{hall.lead?.phones?.length ? <div className="hall-contact"><h3>Hall office</h3><p>{hall.lead.phones.map(phone => <span key={phone}><a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a><br /></span>)}</p></div> : null}<p><Link href={`/services/council-of-wardens#${hall.id}`}>See the full warden directory</Link></p><p className="bodies-source">Warden and office details are from the Dean of Student Affairs list dated 13 October 2026. HEC details were supplied for {hecTerm}; contact your hall office if details have changed.</p></section>
        </div></div>
    </div></main><SiteFooter />
  </div>;
}
