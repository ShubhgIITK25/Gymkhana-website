import Image from "next/image";
import Link from "next/link";
import { CampusMedia } from "@/components/campus-media";
import { ArrowIcon, ExternalIcon } from "@/components/icons";
import { brandLogo } from "@/lib/brand";
import { themeFor } from "@/lib/council-themes";

export type Stat = { value: string | number; label: string };
type Action = { label: string; href: string; external?: boolean };

/** Link adds the GitHub Pages folder to addresses on this site; a plain <a> would not. */
function ActionLink({ action, ghost = false }: { action: Action; ghost?: boolean }) {
  const className = `campus-button${ghost ? " campus-button-ghost" : ""}`;
  return action.external
    ? <a className={className} href={action.href} rel="noopener noreferrer">{action.label}<ExternalIcon /><span className="sr-only"> (opens another site)</span></a>
    : <Link className={className} href={action.href}>{action.label}{!ghost && <ArrowIcon />}</Link>;
}

/** Shown behind pages that have no photograph of their own. */
const fallback = { src: "/content/images/original/Home.webp", focus: "50% 60%" };

/**
 * The photo banner at the top of every inner page. A council's pages use the council's photograph
 * and show its logo; its colour appears as a thin line and on the hatch mark.
 */
export function PageBanner({ title, description, image, imageAlt = "", focus, fit, council, stats, cta, cta2 }: {
  title: string; description: string; image?: string; imageAlt?: string; focus?: string; fit?: "cover" | "contain";
  council?: string; stats?: readonly Stat[]; cta?: Action; cta2?: Action;
}) {
  const own = council ? themeFor(council)?.hero : undefined;
  const photo = image ? { src: image, alt: imageAlt, focus } : own ? { src: own.src, alt: "", focus: own.focus } : { ...fallback, alt: "" };
  return <div className="campus-hero">
    <div className="campus-hero-photo"><CampusMedia src={photo.src} alt={photo.alt} focus={photo.focus} fit={fit} sizes="100vw" priority /></div>
    <div className="campus-hero-copy">
      <h1>{title}</h1>{description && <p>{description}</p>}
      {(cta || cta2) && <div className="campus-actions">
        {cta && <ActionLink action={cta} />}
        {cta2 && <ActionLink action={cta2} ghost />}
      </div>}
      {stats && stats.length > 0 && <dl className="campus-stats">{stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl>}
    </div>
    {council && <span className="campus-hero-emblem"><Image src={brandLogo(council)} alt="" width={240} height={240} sizes="160px" /></span>}
  </div>;
}
