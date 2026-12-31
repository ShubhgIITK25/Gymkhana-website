import Image from "next/image";
import { BodiesShell } from "@/components/bodies-shell";
import { GlobeIcon, InstagramIcon } from "@/components/icons";
import { cells, type Cell } from "@/lib/bodies";
import { identityFor } from "@/lib/identity";

/** The About page's logo files are named after the group's Instagram handle. Nothing shows for a group without one. */
function CellLogo({ slug, size }: { slug: string; size: number }) {
  const handle = identityFor(slug).instagram?.split("/").filter(Boolean).pop();
  return handle && <Image className="cell-logo" src={`/content/images/about/logos/${handle}_logo.jpg`} alt="" width={size} height={size} sizes={`${size}px`} />;
}

function CellLinks({ cell }: { cell: Cell }) {
  const { website, instagram } = identityFor(cell.slug);
  const links = ([["Website", cell.site || website, GlobeIcon], ["Instagram", instagram, InstagramIcon]] as const).flatMap(([label, href, Icon]) => href ? [{ label, href, Icon }] : []);
  return links.length > 0 && <p className="cell-links">{links.map(({ label, href, Icon }) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" title={label} aria-label={`${label} of ${cell.name} (opens in a new tab)`}><Icon /></a>)}</p>;
}

/** The logo and name of each wing, leading to its Instagram page. Wings without one are named only in the cell's description. */
function Wings({ cell }: { cell: Cell }) {
  const wings = cell.wings.map(wing => ({ ...wing, instagram: identityFor(wing.slug).instagram })).filter(wing => wing.instagram);
  return wings.length > 0 && <ul className="cell-wings" aria-label={`Wings of ${cell.name}`}>{wings.map(wing => <li key={wing.slug} id={wing.slug}>
    <a href={wing.instagram} target="_blank" rel="noopener noreferrer"><CellLogo slug={wing.slug} size={48} />{wing.name}<span className="sr-only"> on Instagram (opens in a new tab)</span></a>
  </li>)}</ul>;
}

/** One wide card per cell; the photo changes side from card to card. The ids are what links such as /cells#cwc open. */
export function CellsIndex() {
  return <BodiesShell title="Independent cells" description="" hideBanner>
    <h1 className="sr-only">Independent cells</h1>
    <ul className="cell-cards">{cells.map((cell, index) => <li key={cell.id} id={cell.slug} className="cell-card">
      <div className="cell-photo"><Image src={cell.photo} alt={cell.photoAlt} fill sizes="(max-width: 760px) 92vw, 48vw" loading={index === 0 ? "eager" : "lazy"} /></div>
      <div className="cell-copy">
        <div className="cell-name"><CellLogo slug={cell.slug} size={60} /><h2>{cell.name}</h2></div>
        <p>{cell.description}</p>
        <CellLinks cell={cell} />
        <Wings cell={cell} />
      </div>
    </li>)}</ul>
  </BodiesShell>;
}
