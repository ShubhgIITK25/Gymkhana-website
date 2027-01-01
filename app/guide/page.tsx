import type { Metadata } from "next";
import { CampusShell } from "@/components/campus-shell";
import { GuideList, type GuideItem } from "@/components/guide-list";
import content from "@/content/guide/content.json";

export const metadata: Metadata = { title: "Freshers’ & Student Guide" };

export default function Page() {
  return <CampusShell current="/guide" more={false} banner={<></>}>
    <h1 className="sr-only">{content.title}</h1>
    <GuideList items={content.items as GuideItem[]} />
  </CampusShell>;
}
