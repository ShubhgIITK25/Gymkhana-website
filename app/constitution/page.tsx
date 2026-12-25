import type { Metadata } from "next";
import { ConstitutionPage } from "@/components/info-pages";

export const metadata: Metadata = { title: "Rulebooks" };

export default function Page() {
  return <ConstitutionPage  />;
}
