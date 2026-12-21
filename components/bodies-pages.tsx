import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BodiesShell, CouncilIndex, CouncilPanels } from "@/components/bodies-shell";
import { ClubsDirectory } from "@/components/clubs-directory";
import { CampusSectionTitle } from "@/components/campus-shell";
import { GroupLogo } from "@/components/group-logo";
import { allLogos, identityFor, prettyUrl } from "@/lib/identity";
import { ExternalIcon } from "@/components/icons";
import { bodies, cells, cellBySlug, clubBlurb, clubFor, clubPath, clubsOf, councilBySlug, councils, typeLabels, typePlurals, verifiedOn } from "@/lib/bodies";

const photo: Record<string, { src: string; alt: string }> = {
  snt: { src: "/content/images/campus/kelkar-library.jpg", alt: "The P. K. Kelkar Library at IIT Kanpur" },
  anc: { src: "/content/images/campus/kelkar-library.jpg", alt: "The P. K. Kelkar Library at IIT Kanpur" },
  mnc: { src: "/content/images/gallery/antaragni.jpg", alt: "Antaragni festival artwork from IIT Kanpur" },
  gns: { src: "/content/images/gallery/sports.jpg", alt: "Students playing football on a campus ground" },
};

const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener noreferrer">{children}<ExternalIcon /><span className="sr-only"> (opens another site)</span></a>;
const Notice = () => <div className="campus-note"><div><span>About this list</span><p>{bodies.notice}</p></div></div>;

export function CouncilPage({ slug }: { slug: string }) {
  const council = councilBySlug(slug);
  if (!council) notFound();
  const list = clubsOf(slug);
  const count = (type: string) => list.filter(club => club.type === type).length;
  const stats = [{ value: list.length, label: "Groups listed" }, ...(["club", "society", "hobby-group", "team", "wing"] as const).filter(type => count(type) > 0).map(type => ({ value: count(type), label: typePlurals[type] }))];
  const others = councils.filter(other => other.slug !== slug);
  return <BodiesShell council={council} title={council.name} description={council.description} image={photo[slug].src} imageAlt={photo[slug].alt} stats={stats} cta={{ label: "See the groups", href: "#clubs" }} cta2={{ label: "Council website", href: council.site, external: true }} crumbs={[{ label: "Home", href: "/" }, { label: "Councils", href: "/councils" }, { label: council.short }]}>
    <CampusSectionTitle id="clubs" title="The groups" description={list.length ? `Lists checked ${verifiedOn}. ${bodies.notice}` : `No club list for ${council.short} was available when this page was built.`} />
    {list.length > 0 ? <Suspense fallback={null}><ClubsDirectory lockCouncil={slug} logos={allLogos(list.map(c => c.slug))} /></Suspense> : <p className="bodies-empty-note">Visit the <Ext href={council.site}>council’s own website</Ext> for its clubs, or ask the council’s General Secretary.</p>}
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Other councils" /><CouncilPanelsFor list={others.map(o => o.slug)} /></div>
  </BodiesShell>;
}

function CouncilPanelsFor({ list }: { list: string[] }) {
  return <ul className="bodies-panels bodies-panels-short">{councils.filter(c => list.includes(c.slug)).map(council => <li key={council.id} style={{ "--tone": council.tone } as React.CSSProperties}><Link href={`/${council.slug}`}><b>{council.short}</b><em>Open {council.short}</em></Link></li>)}</ul>;
}

export function ClubPage({ council: councilSlug, slug }: { council: string; slug: string }) {
  const council = councilBySlug(councilSlug);
  const club = clubFor(councilSlug, slug);
  if (!council || !club) notFound();
  const related = clubsOf(councilSlug).filter(item => item.slug !== slug).slice(0, 6);
  const own = identityFor(club.slug);
  return <BodiesShell council={council} title={club.name} description={clubBlurb(club)} cta={{ label: `Back to ${council.short}`, href: `/${council.slug}` }} cta2={own.website ? { label: "Club website", href: own.website, external: true } : undefined} crumbs={[{ label: "Home", href: "/" }, { label: council.short, href: `/${council.slug}` }, { label: club.name }]}>
    <div className="bodies-detail">
      <dl className="bodies-facts">
        {own.logo && <div className="bodies-logo-row"><GroupLogo src={own.logo} name={club.name} size="lg" /></div>}
        {own.website && <div><dt>Website</dt><dd><Ext href={own.website}>{prettyUrl(own.website)}</Ext></dd></div>}
        {own.github && <div><dt>GitHub</dt><dd><Ext href={own.github}>{own.github.replace("https://github.com/", "")}</Ext></dd></div>}
        <div><dt>Type</dt><dd>{typeLabels[club.type]}</dd></div>
        <div><dt>Council</dt><dd><Link href={`/${council.slug}`}>{council.name}</Link></dd></div>
        <div><dt>Council placement</dt><dd>{club.placement === "listed" ? "Listed on an institute page" : "Inferred, not confirmed"}</dd></div>
      </dl>
      <div className="bodies-detail-copy">
        <h2>How to get involved</h2>
        <p>Open the {"ownPage" in club && club.ownPage === false ? "council’s website" : "institute’s page"} for current details, or ask the {council.short} council about joining.</p>
        <p><a className="campus-button" href={club.href} rel="noopener noreferrer">{"ownPage" in club && club.ownPage === false ? "Council website" : "Official page"}<ExternalIcon /><span className="sr-only"> (opens another site)</span></a></p>
        {"note" in club && club.note && <p className="bodies-source">{club.note}</p>}
      </div>
    </div>
    {related.length > 0 && <div className="bodies-more"><CampusSectionTitle title={`More in ${council.short}`} /><ul className="bodies-rows">{related.map(item => <li key={item.id}><Link className="bodies-row" href={clubPath(item)}><b>{item.name}</b><span className="bodies-row-text">{clubBlurb(item)}</span><span className="bodies-row-type">{typeLabels[item.type]}</span></Link></li>)}</ul></div>}
  </BodiesShell>;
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
      <div className="bodies-detail-copy">
        {cell.wings.length > 0 && <><h2>Wings</h2><ul className="bodies-wings">{cell.wings.map(wing => <li key={wing.name}><b>{wing.href ? <Ext href={wing.href}>{wing.name}</Ext> : wing.name}</b>{wing.text && <span>{wing.text}</span>}</li>)}</ul></>}
        {!site && <p className="bodies-source">We found no verified website for this cell. Ask the cell or the Gymkhana for current details.</p>}
      </div>
    </div>
    <div className="bodies-more"><CampusSectionTitle title="Other cells" /><ul className="bodies-rows">{others.map(item => <li key={item.id}><Link className="bodies-row" href={`/cells/${item.slug}`}><b>{item.name}</b><span className="bodies-row-text">{item.description}</span><span className="bodies-row-type">{item.wings.length ? `${item.wings.length} wings` : "Cell"}</span></Link></li>)}</ul></div>
  </BodiesShell>;
}

export function CellsIndex() {
  return <BodiesShell title="Independent cells" description="Cells work apart from the four councils on causes that cut across campus: welfare, enterprise, journalism, outreach, policy and elections." current="/cells" image="/content/images/campus/kelkar-library.jpg" imageAlt="The P. K. Kelkar Library at IIT Kanpur" stats={[{ value: cells.length, label: "Cells" }, { value: cells.reduce((total, cell) => total + cell.wings.length, 0), label: "Wings across the cells" }]}>
    <CampusSectionTitle title="The cells" description="Each cell keeps its own page and its own way of working. Where a cell has wings, they are listed on its page." />
    <ul className="bodies-rows">{cells.map(cell => <li key={cell.id}><Link className="bodies-row" href={`/cells/${cell.slug}`}><b>{cell.name}</b><span className="bodies-row-text">{cell.description}</span><span className="bodies-row-type">{cell.wings.length ? `${cell.wings.length} wings` : "Read more"}</span></Link></li>)}</ul>
    <Notice />
  </BodiesShell>;
}

export function ClubsIndex() {
  const counts = Object.fromEntries(councils.map(council => [council.slug, clubsOf(council.slug).length]));
  return <BodiesShell title="Clubs, hobby groups, societies & teams" description="Every club, society, team and wing across the four councils. Pick one for its page." current="/clubs"
    aside={<><CouncilIndex counts={counts} /><p className="bodies-mast-note">{bodies.clubs.length} groups · lists checked {verifiedOn}</p></>}>
    <p className="bodies-directory-note">{bodies.notice}</p>
    <Suspense fallback={null}><ClubsDirectory logos={allLogos(bodies.clubs.map(c => c.slug))} /></Suspense>
  </BodiesShell>;
}

export function CouncilsIndex() {
  return <BodiesShell title="Four councils run student activities" description="Each council looks after a part of student life and the clubs, societies and teams that belong to it." current="/councils" image="/content/images/campus/kelkar-library.jpg" imageAlt="The P. K. Kelkar Library at IIT Kanpur" stats={[{ value: councils.length, label: "Councils" }, { value: bodies.clubs.length, label: "Groups listed" }, { value: cells.length, label: "Cells" }]} cta={{ label: "Meet the councils", href: "#council-list" }}>
    <CampusSectionTitle id="council-list" title="Pick a council" description="Each council has its own site, its own office bearers and its own set of groups." />
    <CouncilPanels />
    <div className="bodies-more"><CampusSectionTitle title="Also at the Gymkhana" />
      <ul className="bodies-rows"><li><Link className="bodies-row" href="/cells"><b>Independent cells</b><span className="bodies-row-text">Welfare, enterprise, journalism, outreach, policy and elections.</span><span className="bodies-row-type">{cells.length} cells</span></Link></li><li><Link className="bodies-row" href="/clubs"><b>All clubs and teams</b><span className="bodies-row-text">Search every group across the councils.</span><span className="bodies-row-type">{bodies.clubs.length} groups</span></Link></li></ul></div>
    <Notice />
  </BodiesShell>;
}
