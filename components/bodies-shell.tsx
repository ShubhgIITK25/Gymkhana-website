import Link from "next/link";
import { Navigation } from "@/components/home-interactions";
import { SectionTabs } from "@/components/section-tabs";
import { SiteFooter } from "@/components/site-footer";
import { ExternalIcon } from "@/components/icons";
import { HeroArt, type HeroMotif } from "@/components/hero-art";
import { councils, type Council } from "@/lib/bodies";

export type Stat = { value: string | number; label: string };

/** Shared frame for the Bodies pages: nav, peach opening, tabs, footer. A council passes `council` to get its own slim bar. */
export function BodiesShell({ title, description, current, tabs: tabList = [], image, imageAlt, imageFocus, motif, stats, cta, cta2, council, children }: {
  title: string; description: string; current?: string; tabs?: readonly { label: string; href: string }[]; image?: string; imageAlt?: string; imageFocus?: string; motif?: HeroMotif; stats?: Stat[];
  cta?: { label: string; href: string }; cta2?: { label: string; href: string; external?: boolean }; council?: Council; crumbs?: { label: string; href?: string }[]; children: React.ReactNode;
}) {
  return <div className="campus-page bodies-page" id="top" data-council={council?.slug} style={council ? { "--tone": council.tone } as React.CSSProperties : undefined}>
    <a href="#bodies-content" className="skip-link">Skip to content</a>
    <Navigation council={council?.slug} />
    <main id="bodies-content" className="campus-main">
      <div className="campus-hero">
        <div className="campus-hero-copy">
          <h1>{title}</h1><p>{description}</p>
          {(cta || cta2) && <div className="campus-actions">{cta && <a className="campus-button" href={cta.href}>{cta.label}</a>}{cta2 && <a className="campus-button campus-button-ghost" href={cta2.href} {...(cta2.external ? { rel: "noopener noreferrer" } : {})}>{cta2.label}{cta2.external && <><ExternalIcon /><span className="sr-only"> (opens another site)</span></>}</a>}</div>}
          {stats && <dl className="campus-stats">{stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl>}
        </div>
        <HeroArt council={council?.slug} image={image} alt={imageAlt} focus={imageFocus} motif={motif} seal={!image && title.length <= 26 ? `${title} · Students’ Gymkhana` : undefined} />
      </div>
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
