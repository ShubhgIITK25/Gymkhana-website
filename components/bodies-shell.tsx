import Link from "next/link";
import { Navigation } from "@/components/home-interactions";
import { SectionTabs } from "@/components/section-tabs";
import { SiteFooter } from "@/components/site-footer";
import { ExternalIcon } from "@/components/icons";
import { CampusMedia } from "@/components/campus-media";
import { councils, type Council } from "@/lib/bodies";

export type Stat = { value: string | number; label: string };

/**
 * Frame for the Bodies pages. The opening is a masthead: oversized title, a side column
 * with the description and a hairline count index, then an optional photograph plate.
 * A council page switches the masthead to that council's own colour.
 */
export function BodiesShell({ title, description, current, tabs: tabList = [], image, imageAlt, stats, cta, cta2, council, aside, crumbs, children }: {
  title: string; description?: string; current?: string; tabs?: readonly { label: string; href: string }[]; image?: string; imageAlt?: string; stats?: Stat[];
  cta?: { label: string; href: string }; cta2?: { label: string; href: string; external?: boolean }; council?: Council; aside?: React.ReactNode; crumbs?: { label: string; href?: string }[]; children: React.ReactNode;
}) {
  return <div className="campus-page bodies-page" id="top" style={council ? { "--tone": council.tone } as React.CSSProperties : undefined}>
    <a href="#bodies-content" className="skip-link">Skip to content</a>
    <Navigation alwaysVisible />
    <main id="bodies-content" className="campus-main">
      <header className={`bodies-mast${council ? " bodies-mast-council" : ""}`}>
        <div className="bodies-mast-inner">
          {crumbs && crumbs.length > 0 && <div className="bodies-crumbs" role="navigation" aria-label="Breadcrumb"><ol>{crumbs.map((crumb, index) => <li key={crumb.label}>{crumb.href && index < crumbs.length - 1 ? <Link href={crumb.href}>{crumb.label}</Link> : <span aria-current={index === crumbs.length - 1 ? "page" : undefined}>{crumb.label}</span>}</li>)}</ol></div>}
          <h1>{title}</h1>
          <div className="bodies-mast-side">
            {description && <p>{description}</p>}
            {stats && <dl className="bodies-counts">{stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl>}
            {aside}
            {(cta || cta2) && <div className="bodies-mast-actions">
              {cta && <a className="campus-button" href={cta.href}>{cta.label}</a>}
              {cta2 && <a className="campus-button campus-button-ghost" href={cta2.href} {...(cta2.external ? { rel: "noopener noreferrer" } : {})}>{cta2.label}{cta2.external && <><ExternalIcon /><span className="sr-only"> (opens another site)</span></>}</a>}
            </div>}
          </div>
        </div>
      </header>
      {image && imageAlt && <figure className="bodies-plate">
        <div className="bodies-plate-media"><CampusMedia src={image} alt={imageAlt} sizes="100vw" priority /></div>
        <figcaption>{imageAlt}</figcaption>
      </figure>}
      {!council && tabList.length > 0 && <SectionTabs items={tabList} current={current} label="In this section" />}
      <div className="campus-body">{children}</div>
    </main>
    <SiteFooter />
  </div>;
}

export function CouncilPanels() {
  return <ul className="bodies-panels">{councils.map(council => <li key={council.id} style={{ "--tone": council.tone } as React.CSSProperties}>
    <Link href={`/${council.slug}`}><b>{council.short}</b><span>{council.description}</span><em>Open {council.short}</em></Link>
  </li>)}</ul>;
}

/** Small council index used at the top of the clubs directory. */
export function CouncilIndex({ counts }: { counts: Record<string, number> }) {
  return <ul className="bodies-councils-index">{councils.map(council => <li key={council.id} style={{ "--tone": council.tone } as React.CSSProperties}>
    <Link href={`/${council.slug}`}><b>{council.short}</b><span>{counts[council.slug] ?? 0} groups</span></Link>
  </li>)}</ul>;
}