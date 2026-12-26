import type { Metadata } from "next";
import { BodiesShell } from "@/components/bodies-shell";
import { CampusSectionTitle } from "@/components/campus-shell";
import { PoolBanners } from "@/components/interhall";
import { InterhallEvents } from "@/components/interhall-events";
import data from "@/content/events/interhall.json";

export const metadata: Metadata = { title: "Interhall events" };

export default function Page() {
  return <BodiesShell title="Interhall events" description={data.intro} cta={{ label: "Meet the pools", href: "#pools" }} cta2={{ label: "Back to Fests & Flagships", href: "/fests#interhall" }}>
    <CampusSectionTitle id="pools" eyebrow="" title="Six pools, one Championship" />
    <PoolBanners />
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="The big contests" description="Freshers and GC: where the pools meet." /><InterhallEvents full /></div>
  </BodiesShell>;
}
