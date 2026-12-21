import type { Metadata } from "next";
import { CampusShell, CampusOpening, CampusSectionTitle } from "@/components/campus-shell";
import { CampusGallery } from "@/components/campus-gallery";
import { GallerySlider, type SliderPhoto } from "@/components/gallery-slider";
import { CampusMedia } from "@/components/campus-media";
import { ExternalIcon } from "@/components/icons";
import content from "@/content/gallery/content.json";

export const metadata: Metadata = { title: "Gallery" };

export default function Page() {
  const items = content.items as SliderPhoto[];
  const cover = items.find(item => item.category === "Campus") ?? items[0];
  return <CampusShell current="/gallery" opening={
    <CampusOpening variant="gallery" title={content.title} description={content.description}
      meta={<span>{items.length} photographs from {new Set(items.map(item => item.category)).size} collections</span>}
      aside={<figure className="campus-open-print">
        <div className="campus-open-print-media"><CampusMedia src={cover.image} alt={cover.alt} fit={cover.imageFit} sizes="(max-width: 900px) 92vw, 46vw" priority /></div>
        <figcaption><small>{cover.category}</small><b>{cover.title}</b><a href={cover.source} rel="noopener noreferrer">{cover.credit}<ExternalIcon /></a></figcaption>
      </figure>} />
  }>
    <section className="campus-slider-block" aria-label="Featured photographs">
      <GallerySlider items={items} />
    </section>
    <CampusSectionTitle id="photographs" title="Every photograph" description="Official pictures with credits and links to the original collection. Dates are not inferred from publication pages." />
    <CampusGallery />
  </CampusShell>;
}
