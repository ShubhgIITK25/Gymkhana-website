import { Navigation } from "@/components/home-interactions";
import { SectionTabs } from "@/components/section-tabs";
import { SiteFooter } from "@/components/site-footer";
import { CalendarIcon, CompassIcon, HeartIcon, ImageIcon, SparkIcon } from "@/components/icons";

const pages = [
  { label: "Events", href: "/events", Icon: CalendarIcon },
  { label: "Fests", href: "/fests", Icon: SparkIcon },
  { label: "Initiatives", href: "/initiatives", Icon: HeartIcon },
  { label: "Student guide", href: "/guide", Icon: CompassIcon },
  { label: "Gallery", href: "/gallery", Icon: ImageIcon },
] as const;

export type CampusOpeningVariant = "events" | "fests" | "initiatives" | "gallery" | "guide";

export function CampusShell({ current, opening, children }: {
  current: string; opening: React.ReactNode; children: React.ReactNode;
}) {
  return <div className="campus-page" id="top">
    <a href="#campus-content" className="skip-link">Skip to content</a>
    <Navigation alwaysVisible />
    <main id="campus-content" className="campus-main">
      {opening}
      <SectionTabs label="Campus life pages" current={current} items={pages.map(({ label, href, Icon }) => ({ label, href, icon: <Icon /> }))} />
      <div className="campus-body">{children}</div>
    </main>
    <SiteFooter />
  </div>;
}

/**
 * Each campus-life page opens differently:
 * events is a plain masthead, fests a night band, initiatives a peach banner,
 * gallery a print with its caption, guide a tinted cover.
 */
export function CampusOpening({ variant, title, description, meta, aside, children }: {
  variant: CampusOpeningVariant; title: string; description: string; meta?: React.ReactNode;
  aside?: React.ReactNode; children?: React.ReactNode;
}) {
  return <section className={`campus-open campus-open-${variant}`} aria-labelledby="campus-open-title">
    <div className="campus-open-inner">
      <div className="campus-open-copy">
        <h1 id="campus-open-title">{title}</h1>
        <div className="campus-open-side">
          <p>{description}</p>
          {meta && <div className="campus-open-meta">{meta}</div>}
          {children}
        </div>
      </div>
      {aside}
    </div>
  </section>;
}

export function CampusSectionTitle({ title, description, id }: { eyebrow?: string; title: string; description?: string; id?: string }) {
  return <div className="campus-section-title" id={id}><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}
