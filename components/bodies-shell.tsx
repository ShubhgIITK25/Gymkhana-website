import Link from "next/link";
import { PageBanner, type Stat } from "@/components/page-banner";
import { SectionTabs } from "@/components/section-tabs";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { councils, type Council } from "@/lib/bodies";

/** Shared frame for the Bodies pages: menu, photo banner, tabs, footer. A council passes `council` to get its own photograph, logo and accent colour. */
export function BodiesShell({ title, description, hideBanner = false, current, tabs: tabList = [], image, imageAlt, imageFocus, stats, cta, cta2, council, children }: {
  hideBanner?: boolean;
  title: string; description: string; current?: string; tabs?: readonly { label: string; href: string }[]; image?: string; imageAlt?: string; imageFocus?: string; stats?: Stat[];
  cta?: { label: string; href: string }; cta2?: { label: string; href: string; external?: boolean }; council?: Council; crumbs?: { label: string; href?: string }[]; children: React.ReactNode;
}) {
  return <div className="campus-page bodies-page" id="top" data-council={council?.slug} style={council ? { "--tone": council.tone } as React.CSSProperties : undefined}>
    <a href="#bodies-content" className="skip-link">Skip to content</a>
    <SiteHeader />
    <main id="bodies-content" className="campus-main">
      {!hideBanner &&
        <PageBanner title={title} description={description} image={image} imageAlt={imageAlt} focus={imageFocus} council={council?.slug} stats={stats} cta={cta} cta2={cta2} />}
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
