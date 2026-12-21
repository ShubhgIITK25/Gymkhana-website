import Link from "next/link";
import { Navigation } from "@/components/home-interactions";
import { SiteFooter } from "@/components/site-footer";
import { ExternalIcon } from "@/components/icons";
import { CampusMedia } from "@/components/campus-media";
import { councils, type Council } from "@/lib/bodies";

const tabs = [
  { label: "Councils", href: "/councils" },
  { label: "Cells", href: "/cells" },
  { label: "Clubs & teams", href: "/clubs" },
] as const;

export type Stat = { value: string | number; label: string };

/** Shared frame for the Bodies pages: nav, peach opening, tabs, footer. A council passes `council` to get its own slim bar. */
export function BodiesShell({ title, description, current, tabs: tabList = tabs, image, imageAlt, stats, cta, council, crumbs, children }: {
  title: string; description: string; current?: string; tabs?: readonly { label: string; href: string }[]; image?: string; imageAlt?: string; stats?: Stat[];
  cta?: { label: string; href: string }; council?: Council; crumbs?: { label: string; href?: string }[]; children: React.ReactNode;
}) {
  return <div className="campus-page bodies-page" id="top" style={council ? { "--tone": council.tone } as React.CSSProperties : undefined}>
    <a href="#bodies-content" className="skip-link">Skip to content</a>
    <Navigation alwaysVisible />
    <main id="bodies-content" className="campus-main">
      {council && <div className="council-bar">
        <Link className="council-bar-name" href={`/${council.slug}`}>{council.name}</Link>
        <div>
          <Link href={`/${council.slug}#clubs`}>Clubs &amp; teams</Link>
          <a href={council.site} rel="noopener noreferrer">{council.siteLabel}<ExternalIcon /><span className="sr-only"> (opens another site)</span></a>
          <Link href="/councils">All councils</Link>
        </div>
      </div>}
      <div className={`campus-hero${image ? "" : " campus-hero-solo"}`}>
        <div className="campus-hero-copy">
          <div className="campus-breadcrumb">{(crumbs ?? [{ label: "Home", href: "/" }, { label: "Bodies" }]).map((crumb, index) => <span key={crumb.label} className="campus-crumb">{index > 0 && <span aria-hidden="true">/ </span>}{crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : crumb.label}</span>)}</div>
          <h1>{title}</h1><p>{description}</p>
          {cta && <a className="campus-button" href={cta.href}>{cta.label}</a>}
          {stats && <dl className="campus-stats">{stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl>}
        </div>
        {image && <div className="campus-hero-image"><CampusMedia src={image} alt={imageAlt} sizes="(max-width: 900px) 100vw, 40vw" priority /></div>}
      </div>
      {!council && tabList.length > 0 && <div className="campus-tabs-wrap"><nav className="campus-tabs" aria-label="In this section">{tabList.map(tab => <Link key={tab.href} href={tab.href} aria-current={current === tab.href ? "page" : undefined}>{tab.label}</Link>)}</nav></div>}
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
