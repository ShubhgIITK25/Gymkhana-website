import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import councils from "@/content/councils/content.json";
import { brandLogo } from "@/lib/brand";
import { themeFor } from "@/lib/council-themes";

/**
 * The council blocks: a clear photograph, then the council's colour with its own logo, a line about it, and a link.
 * A block widens on hover; its content keeps a fixed width (the narrowest a block gets) so nothing re-wraps.
 * `only` limits the blocks to some council slugs, and `compact` is the shorter version for "Other councils".
 */
export function CouncilBlocks({ only, compact = false }: { only?: string[]; compact?: boolean }) {
  const list = councils.filter(council => !only || only.includes(council.href.replace("/", "")));
  return <ul className={`cb-list${compact ? " cb-compact" : ""}`} style={{ "--n": list.length } as React.CSSProperties}>{list.map(council => {
    const slug = council.href.replace("/", "");
    const photo = themeFor(slug)?.hero;
    return <li key={council.id} className="cb-item" style={{ "--tone": council.tone } as React.CSSProperties}>
      {photo && <span className="cb-window"><Image className="cb-photo" src={photo.src} alt="" fill sizes="(max-width: 900px) 100vw, 40vw" style={{ objectPosition: photo.focus }} /></span>}
      <Link href={council.href}>
        <span className="cb-seal"><Image src={brandLogo(slug)} alt="" width={160} height={160} sizes="96px" /></span>
        <b className="cb-title">{council.title}</b>
        <span className="cb-desc">{council.description}</span>
        <em>Explore council<span className="sr-only"> {council.title}</span><ArrowIcon /></em>
      </Link>
    </li>;
  })}</ul>;
}
