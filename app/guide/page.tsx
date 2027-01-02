import type { Metadata } from "next";
import { CampusShell } from "@/components/campus-shell";
import { GuideDirectory, type GuideItem } from "@/components/guide-directory";
import content from "@/content/guide/content.json";

export const metadata: Metadata = { title: "Freshers’ & Student Guide" };

export default function Page() {
  return <CampusShell current="/guide" banner={<GuideDirectory title={content.title} description={content.description} items={content.items as GuideItem[]} />} />;
}
