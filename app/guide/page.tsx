import type { Metadata } from "next";
import { CampusShell, CampusSectionTitle } from "@/components/campus-shell";
import { CampusList, type CampusEntry } from "@/components/campus-list";
import content from "@/content/guide/content.json";

export const metadata: Metadata = { title: "Freshers’ & Student Guide" };

export default function Page() {
  const items = content.items as CampusEntry[];
  return <CampusShell current="/guide" more={false} banner={<></>}>
    <h1 className="sr-only">{content.title}</h1>
    <CampusSectionTitle id="resources" eyebrow="Keep these bookmarked" title="The right resource, in one place" />
    <CampusList items={items} searchLabel="Search student resources" />
  </CampusShell>;
}
