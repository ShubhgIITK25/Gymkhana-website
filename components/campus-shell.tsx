import Link from "next/link";
import { PageBanner, type Stat } from "@/components/page-banner";
import { SectionTabs } from "@/components/section-tabs";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ArrowIcon, CalendarIcon, CompassIcon, HeartIcon, ImageIcon, SparkIcon } from "@/components/icons";

const pages = [
  { label: "Events", href: "/events", Icon: CalendarIcon, blurb: "What’s happening and what’s next." },
  { label: "Fests", href: "/fests", Icon: SparkIcon, blurb: "Culture, technology and sport at full volume." },
  { label: "Initiatives", href: "/initiatives", Icon: HeartIcon, blurb: "Programmes that give back to the community." },
  { label: "Student guide", href: "/guide", Icon: CompassIcon, blurb: "Everything you need to settle in." },
  { label: "Gallery", href: "/gallery", Icon: ImageIcon, blurb: "Campus life through the lens." },
] as const;

export type CampusStat = Stat;

export function CampusShell({ title, description, image, imageAlt, imageFit = "cover", current, stats, cta, children }: {
  title: string; eyebrow: string; description: string; image: string; imageAlt: string; imageFit?: "cover" | "contain";
  current: string; stats?: CampusStat[]; cta?: { label: string; href: string }; children: React.ReactNode;
}) {
  const index = pages.findIndex(page => page.href === current);
  const more = [1, 2].map(step => pages[(index + step) % pages.length]);
  return <div className="campus-page" id="top">
    <a href="#campus-content" className="skip-link">Skip to content</a>
    <SiteHeader />
    <main id="campus-content" className="campus-main">
      <PageBanner title={title} description={description} image={image} imageAlt={imageAlt} fit={imageFit} stats={stats} cta={cta} />
      <SectionTabs label="Campus life pages" current={current} items={pages.map(({ label, href, Icon }) => ({ label, href, icon: <Icon /> }))} />
      <div className="campus-body">
        {children}
        <aside className="campus-more" aria-label="Keep exploring">
          <div className="campus-section-title"><h2>More from campus life</h2></div>
          <div className="campus-more-grid">{more.map(({ label, href, Icon, blurb }) => <Link key={href} href={href}><Icon /><span><b>{label}</b>{blurb}</span><ArrowIcon /></Link>)}</div>
        </aside>
      </div>
    </main>
    <SiteFooter />
  </div>;
}

export function CampusSectionTitle({ eyebrow, title, description, id }: { eyebrow: string; title: string; description?: string; id?: string }) {
  return <div className="campus-section-title" id={id}><span className="campus-eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}
