import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BodiesShell } from "@/components/bodies-shell";
import { CouncilBlocks } from "@/components/council-blocks";
import { ClubsDirectory } from "@/components/clubs-directory";
import { CampusSectionTitle } from "@/components/campus-shell";
import { allLogos, identitiesFor } from "@/lib/identity";
import Image from "next/image";
import { ExternalIcon } from "@/components/icons";
import { themeFor } from "@/lib/council-themes";
import { Avatar } from "@/components/avatar";
import { councilCoordinators, instituteSecretaries, named, profiles, type Holder } from "@/lib/holders";
import { leadersOfCouncil } from "@/lib/office-holders";
import { PersonGrid } from "@/components/person-card";
import { bodies, cells, clubsOf, councilBySlug, councils, typeLabels, typePlurals } from "@/lib/bodies";


export function CouncilPage({ slug }: { slug: string }) {
  const council = councilBySlug(slug);
  if (!council) notFound();
  const list = clubsOf(slug);
  const count = (type: string) => list.filter(club => club.type === type).length;
  const stats = [{ value: list.length, label: "Groups listed" }, ...(["club", "society", "hobby-group", "team", "wing"] as const).filter(type => count(type) > 0).map(type => ({ value: count(type), label: typePlurals[type] }))];
  const others = councils.filter(other => other.slug !== slug);
  const theme = themeFor(slug);
  const leaders = leadersOfCouncil(slug);
  return <BodiesShell council={council} title={council.name} description={council.description} image={theme?.hero.src} imageAlt={theme?.hero.alt} imageFocus={theme?.hero.focus} stats={stats} cta={{ label: "See clubs and teams", href: "#clubs" }} cta2={council.site ? { label: "Council website", href: council.site, external: true } : undefined} crumbs={[{ label: "Home", href: "/" }, { label: "Councils", href: "/councils" }, { label: council.short }]}>
    {leaders.length > 0 && <div className="council-leaders"><CampusSectionTitle eyebrow="" title={leaders.length > 1 ? "General Secretaries" : "General Secretary"} />{leaders.map(person => <div key={person.id} className="info-president">
      <Avatar id={person.id} name={person.name} shape="portrait" sizes="(max-width: 900px) 50vw, 20rem" />
      <div><p className="info-name">{person.name}</p><p className="bodies-source">{person.title}, {person.unit}</p></div>
    </div>)}</div>}
    <Runners holders={named(instituteSecretaries(slug))} title="Institute Secretaries" />
    <Runners holders={named(councilCoordinators(slug))} title="Council coordinators" />
    <CampusSectionTitle id="clubs" eyebrow="" title={list.length ? `${list.length} clubs, societies, teams and wings` : "Clubs and teams"} description={list.length ? undefined : `No club list for ${council.short} was available when this page was built.`} />
    {list.length > 0 ? <Suspense fallback={null}><ClubsDirectory lockCouncil={slug} logos={allLogos(list.map(c => c.slug))} identities={identitiesFor(list.map(c => c.slug))} /></Suspense> : <p className="bodies-empty-note">Ask the council’s General Secretary about its clubs.</p>}
    {theme?.fest && <CouncilFest council={council.short} fest={theme.fest} photo={theme.festPhoto} />}
    {theme && theme.pictures.length > 0 && <CouncilPictures council={council.short} photos={theme.pictures} />}
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Other councils" /><CouncilBlocks only={others.map(o => o.slug)} compact /></div>
  </BodiesShell>;
}

/** Who runs the council, from data/<year>/. Nothing shows until someone is listed there. */
function Runners({ holders, title }: { holders: readonly Holder[]; title: string }) {
  return holders.length > 0 && <div className="bodies-more"><CampusSectionTitle eyebrow="" title={title} />
    <PersonGrid people={holders.map(holder => ({ id: holder.id, name: holder.name, role: holder.post, email: holder.email, image: holder.image, links: profiles(holder) }))} /></div>;
}

type Fest = NonNullable<ReturnType<typeof themeFor>>["fest"];
type Photo = NonNullable<ReturnType<typeof themeFor>>["hero"];

/** The council's flagship festival: council colour, ripple rings, the festival's own mark and (where one exists) a photograph. */
function CouncilFest({ council, fest, photo }: { council: string; fest: NonNullable<Fest>; photo: Photo | null }) {
  return <section className="cth-fest" aria-labelledby="cth-fest-h" data-photo={photo ? "" : undefined}>
    <div className="cth-fest-media">
      {photo && <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 900px) 92vw, 46vw" style={{ objectPosition: photo.focus }} />}
      <span className="cth-fest-logo" style={{ background: fest.logoBg }}><Image src={fest.logo} alt={`${fest.title} logo`} width={200} height={200} sizes="120px" /></span>
    </div>
    <div className="cth-fest-copy">
      <p>{council}’s flagship festival</p>
      <h2 id="cth-fest-h">{fest.title}</h2>
      <p>{fest.description}</p>
      <p className="cth-fest-date">{fest.title} {fest.edition}: {fest.when}</p>
      <a className="campus-button" href={fest.href} rel="noopener noreferrer">Discover {fest.title}<ExternalIcon /><span className="sr-only"> (opens another site)</span></a>
    </div>
  </section>;
}

/** Two or three of the gallery's photographs that belong to this council. */
function CouncilPictures({ council, photos }: { council: string; photos: Photo[] }) {
  return <section className="cth-pictures" aria-labelledby="cth-pictures-h">
    <div className="cth-pictures-head"><h2 id="cth-pictures-h">{council} in pictures</h2><Link href="/gallery">Open the gallery</Link></div>
    <ul data-count={photos.length}>{photos.map(photo => <li key={photo.id}>
      <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 900px) 92vw, 40vw" style={{ objectPosition: photo.focus }} />
      <span className="cth-caption">{photo.title}</span>
    </li>)}</ul>
  </section>;
}


export function ClubsIndex() {
  return <BodiesShell title="Clubs, hobby groups, societies & teams" description="Every club, society, team and wing across the four councils." current="/clubs" image="/content/images/gallery/campus-sac-dusk.webp" imageAlt="The lit sign and tower of the Students’ Activity Centre at dusk" stats={[{ value: bodies.clubs.length, label: "Groups listed" }, ...Object.keys(typeLabels).map(key => ({ value: bodies.clubs.filter(c => c.type === key).length, label: typePlurals[key] }))]}>
    <Suspense fallback={null}><ClubsDirectory logos={allLogos(bodies.clubs.map(c => c.slug))} /></Suspense>
  </BodiesShell>;
}

export function CouncilsIndex() {
  return <BodiesShell title="Four councils run student activities" description="Each council looks after a part of student life and the clubs, societies and teams that belong to it." current="/councils" image="/content/images/gallery/campus-sac-tower.webp" imageAlt="The Students’ Activity Centre tower framed by red and yellow flowers" stats={[{ value: councils.length, label: "Councils" }, { value: bodies.clubs.length, label: "Groups listed" }, { value: cells.length, label: "Cells" }]} cta={{ label: "Meet the councils", href: "#council-list" }}>
    <CampusSectionTitle id="council-list" eyebrow="" title="Pick a council" />
    <CouncilBlocks />
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Also at the Gymkhana" />
      <ul className="bodies-cells"><li><Link href="/cells"><b>Independent cells</b><span>Welfare, enterprise, journalism, outreach, policy and elections.</span><em>{cells.length} cells</em></Link></li><li><Link href="/clubs"><b>All clubs and teams</b><span>Search every group across the councils.</span><em>{bodies.clubs.length} groups</em></Link></li></ul></div>
  </BodiesShell>;
}
