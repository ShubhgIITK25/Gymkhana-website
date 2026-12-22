import type { Metadata } from "next";
import { CampusShell, CampusSectionTitle } from "@/components/campus-shell";
import { CampusGallery } from "@/components/campus-gallery";
import { GallerySlider, type SliderPhoto } from "@/components/gallery-slider";
import content from "@/content/gallery/content.json";

export const metadata: Metadata = { title: "Gallery" };

export default function Page() {
  return <CampusShell current="/gallery" title={content.title} eyebrow="Through the campus lens" description={content.description} image="/content/images/gallery/antaragni-dance.jpg" imageAlt="A classical dancer performing on the Antaragni stage" imageCredit={{ text: "Vineethkuruvath · CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/File:Indian_IITK.JPG" }} cta={{ label: "View the photographs", href: "#photographs" }}
    stats={[{ value: content.items.length, label: "Photographs" }, { value: new Set(content.items.map(item => item.category)).size, label: "Collections" }]}>
    <GallerySlider items={content.items as SliderPhoto[]} />
    <CampusSectionTitle id="photographs" eyebrow="Life beyond the lecture hall" title="Campus in pictures" description="Photographs with credits and links to the original collections. Image dates are not inferred from publication pages." />
    <CampusGallery />
  </CampusShell>;
}
