import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BodiesShell } from "@/components/bodies-shell";
import { CouncilBlocks } from "@/components/council-blocks";
import { ClubDeck } from "@/components/club-deck";
import { ClubsDirectory } from "@/components/clubs-directory";
import { CampusSectionTitle } from "@/components/campus-shell";
import { GroupLogo } from "@/components/group-logo";
import { RichText } from "@/components/rich-text";
import { Contacts } from "@/components/service-pages";
import { allLogos, identitiesFor, identityFor, prettyUrl } from "@/lib/identity";
import Image from "next/image";
import { ExternalIcon } from "@/components/icons";
import { themeFor } from "@/lib/council-themes";
import { Avatar } from "@/components/avatar";
import { detailsChecked, detailsFor } from "@/lib/club-details";
import { councilCoordinators, groupPeople, headsOfCell, instituteSecretaries, managersOfWing, named, profiles, type Holder } from "@/lib/holders";
import { leadersOfCouncil } from "@/lib/office-holders";
import { PersonGrid } from "@/components/person-card";
import { bodies, cells, cellBySlug, clubFor, clubPath, clubsOf, councilBySlug, councils, typeLabels, typePlurals, wingPath, type DeckItem } from "@/lib/bodies";


const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener noreferrer">{children}<ExternalIcon /><span className="sr-only"> (opens another site)</span></a>;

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

/** Who runs a club, cell or wing, from data/<year>/. Nothing shows until someone is listed there. */
function Runners({ holders, title = "Who runs it" }: { holders: readonly Holder[]; title?: string }) {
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


export function ClubPage({ council: councilSlug, slug }: { council: string; slug: string }) {
  const council = councilBySlug(councilSlug);
  const club = clubFor(councilSlug, slug);
  if (!council || !club) notFound();
  const related = clubsOf(councilSlug).filter(item => item.slug !== slug).slice(0, 6);
  const own = identityFor(club.slug);
  const detail = detailsFor(club.slug);
  const leaders = leadersOfCouncil(councilSlug);
  return <BodiesShell council={council} title={club.name} description={club.description} cta={{ label: `Back to ${council.short}`, href: `/${council.slug}` }} cta2={own.website ? { label: "Club website", href: own.website, external: true } : undefined} crumbs={[{ label: "Home", href: "/" }, { label: council.short, href: `/${council.slug}` }, { label: club.name }]}>
    <div className="bodies-detail">
      <dl className="bodies-facts">
        {own.logo && <div className="bodies-logo-row"><GroupLogo src={own.logo} name={club.name} size="lg" /></div>}
        {own.website && <div><dt>Website</dt><dd><Ext href={own.website}>{prettyUrl(own.website)}</Ext></dd></div>}
        {own.github && <div><dt>GitHub</dt><dd><Ext href={own.github}>{own.github.replace("https://github.com/", "")}</Ext></dd></div>}
        {detail?.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd><RichText>{value}</RichText></dd></div>)}
        <div><dt>Type</dt><dd>{typeLabels[club.type]}</dd></div>
        <div><dt>Council</dt><dd><Link href={`/${council.slug}`}>{council.name}</Link></dd></div>
        <div><dt>Council placement</dt><dd>{club.placement === "listed" ? "Listed on an institute page" : "Inferred, not confirmed"}</dd></div>
      </dl>
      <div className="bodies-detail-copy">
        {detail && <>
          <h2>About</h2>
          {detail.about.map(text => <p key={text}>{text}</p>)}
          {detail.activities.length > 0 && <><h2>What it does</h2><ul className="bodies-activities">{detail.activities.map(item => <li key={item}>{item}</li>)}</ul></>}
        </>}
        <h2>How to get involved</h2>
        <p>{detail && detail.contacts.length > 0 ? "Get in touch below, or ask" : "Ask"} the <Link href={`/${council.slug}`}>{council.name}</Link> about joining.{leaders.length > 0 && <> Speak to {leaders.map(person => `${person.name} (${person.title})`).join(" or ")}.</>}</p>
        {detail && detail.contacts.length > 0 && <Contacts items={detail.contacts} />}
        {club.href && <p><a className="campus-button" href={club.href} rel="noopener noreferrer">Council website<ExternalIcon /><span className="sr-only"> (opens another site)</span></a></p>}
        {detail && <p className="bodies-source">Taken from IIT Kanpur’s own pages, checked on {detailsChecked}. Timings and people change, so ask before you go.</p>}
        {"note" in club && club.note && <p className="bodies-source">{club.note}</p>}
      </div>
    </div>
    <Runners holders={groupPeople(councilSlug, slug)} />
    {related.length > 0 && <div className="bodies-more"><CampusSectionTitle eyebrow="" title={`More in ${council.short}`} /><ul className="bodies-grid">{related.map(item => <li key={item.id} style={{ "--tone": council.tone } as React.CSSProperties}><Link className="bodies-card" href={clubPath(item)}><span className="bodies-card-top"><GroupLogo src={identityFor(item.slug).logo} name={item.name} /><span className="bodies-card-meta"><span>{typeLabels[item.type]}</span></span></span><b>{item.name}</b></Link></li>)}</ul></div>}
  </BodiesShell>;
}

/** This site does not link to iitk.ac.in: what readers need from there has a page here. Such sources are named without a link. */
const onInstituteSite = (url: string) => /(^|\.)iitk\.ac\.in$/.test(new URL(url).hostname);

type Cell = NonNullable<ReturnType<typeof cellBySlug>>;

/** A cell's wings in the shape the club card deck reads. */
const wingCards = (cell: Cell): DeckItem[] => cell.wings.map(wing => ({
  id: wing.slug, slug: wing.slug, name: wing.name, council: cell.slug, type: "wing", description: wing.text,
  placement: "listed", href: wing.href ?? "", ownPage: true, source: wing.sources[0].url, path: wingPath(cell.slug, wing.slug),
}));

function wingIdentity(wing: Cell["wings"][number]) {
  const instagram = wing.links.find(link => link.label === "Instagram")?.url;
  return { ...identityFor(wing.slug), website: wing.href ?? undefined, email: wing.email || undefined, instagram };
}

export function CellPage({ slug }: { slug: string }) {
  const cell = cellBySlug(slug);
  if (!cell) notFound();
  const others = cells.filter(item => item.slug !== slug);
  const own = identityFor(cell.slug);
  const site = cell.site || own.website;
  return <BodiesShell title={cell.name} description={cell.description} current="/cells" crumbs={[{ label: "Home", href: "/" }, { label: "Cells", href: "/cells" }, { label: cell.short }]}>
    <div className="bodies-detail">
      <dl className="bodies-facts">
        {own.logo && <div className="bodies-logo-row"><GroupLogo src={own.logo} name={cell.name} size="lg" /></div>}
        <div><dt>Kind</dt><dd>Independent cell of the Students’ Gymkhana</dd></div>
        {site && <div><dt>Website</dt><dd><Ext href={site}>{prettyUrl(site)}</Ext></dd></div>}
        {own.github && <div><dt>GitHub</dt><dd><Ext href={own.github}>{own.github.replace("https://github.com/", "")}</Ext></dd></div>}
        {"email" in cell && cell.email && <div><dt>Email</dt><dd><a href={`mailto:${cell.email}`}>{cell.email}</a></dd></div>}
      </dl>
    </div>
    <Runners holders={headsOfCell(cell.slug)} />
    {cell.wings.length > 0 && <div className="bodies-more">
      <CampusSectionTitle eyebrow="" title={`${cell.wings.length} wings`} />
      <div className="campus-list bodies-directory" data-carousel>
        <ClubDeck items={wingCards(cell)} serials={Object.fromEntries(cell.wings.map((wing, i) => [wing.slug, i + 1]))} label={`${cell.name} wings`} identities={Object.fromEntries(cell.wings.map(wing => [wing.slug, wingIdentity(wing)]))} />
      </div>
    </div>}
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Other cells" /><ul className="bodies-grid">{others.map(item => <li key={item.id}><Link className="bodies-card" href={`/cells/${item.slug}`}><span className="bodies-card-top"><GroupLogo src={identityFor(item.slug).logo} name={item.name} /></span><b>{item.name}</b></Link></li>)}</ul></div>
  </BodiesShell>;
}

export function WingPage({ cell: cellSlug, slug }: { cell: string; slug: string }) {
  const cell = cellBySlug(cellSlug);
  const wing = cell?.wings.find(item => item.slug === slug);
  if (!cell || !wing) notFound();
  const own = identityFor(wing.slug);
  const others = cell.wings.filter(item => item.slug !== slug);
  return <BodiesShell title={wing.name} description={wing.text} current="/cells" cta={{ label: `Back to ${cell.short}`, href: `/cells/${cell.slug}` }} cta2={wing.href ? { label: "Wing website", href: wing.href, external: true } : undefined}>
    <div className="bodies-detail">
      <dl className="bodies-facts">
        {own.logo && <div className="bodies-logo-row"><GroupLogo src={own.logo} name={wing.name} size="lg" /></div>}
        <div><dt>Part of</dt><dd><Link href={`/cells/${cell.slug}`}>{cell.name}</Link></dd></div>
        {wing.email && <div><dt>Email</dt><dd><a href={`mailto:${wing.email}`}>{wing.email}</a></dd></div>}
        {wing.links.length > 0 && <div><dt>Find it online</dt>{wing.links.map(link => <dd key={link.url}><Ext href={link.url}>{link.label}</Ext></dd>)}</div>}
      </dl>
      <div className="bodies-detail-copy">
        <h2>About</h2>
        {wing.about.map(text => <p key={text}>{text}</p>)}
        <h2>What it does</h2>
        <ul className="bodies-activities">{wing.activities.map(item => <li key={item}>{item}</li>)}</ul>
        <p className="bodies-source">Sources: {wing.sources.map((source, index) => <span key={source.url}>{index > 0 && ", "}{onInstituteSite(source.url) ? source.label : <Ext href={source.url}>{source.label}</Ext>}</span>)}.</p>
      </div>
    </div>
    <Runners holders={managersOfWing(cell.slug, wing.slug)} />
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title={`Other ${cell.short} wings`} /><ul className="bodies-grid">{others.map(item => <li key={item.slug}><Link className="bodies-card" href={wingPath(cell.slug, item.slug)}><span className="bodies-card-top"><GroupLogo src={identityFor(item.slug).logo} name={item.name} /></span><b>{item.name}</b></Link></li>)}</ul></div>
  </BodiesShell>;
}

export function CellsIndex() {
  return <BodiesShell title="Independent cells" description="Cells work apart from the four councils on causes that cut across campus: welfare, enterprise, journalism, outreach, policy and elections." current="/cells" image="/content/images/gallery/campus-from-above.webp" imageAlt="Red-brick buildings, lawns and trees on campus seen from above" stats={[{ value: cells.length, label: "Cells" }, { value: cells.find(c => c.slug === "cwc")!.wings.length, label: "CWC wings" }]}>
    <CampusSectionTitle eyebrow="" title="Six cells" />
    <ul className="bodies-cells">{cells.map(cell => <li key={cell.id}><Link href={`/cells/${cell.slug}`}><GroupLogo src={identityFor(cell.slug).logo} name={cell.name} /><b>{cell.name}</b><span>{cell.description}</span><em>{cell.wings.length ? `${cell.wings.length} wings` : "Read more"}</em></Link></li>)}</ul>
  </BodiesShell>;
}

export function ClubsIndex() {
  return <BodiesShell title="Clubs, hobby groups, societies & teams" description="Every club, society, team and wing across the four councils. Pick one for its page." current="/clubs" image="/content/images/gallery/campus-sac-dusk.webp" imageAlt="The lit sign and tower of the Students’ Activity Centre at dusk" stats={[{ value: bodies.clubs.length, label: "Groups listed" }, ...Object.keys(typeLabels).map(key => ({ value: bodies.clubs.filter(c => c.type === key).length, label: typePlurals[key] }))]}>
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
