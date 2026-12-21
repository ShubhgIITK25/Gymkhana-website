import type { Metadata } from "next";
import { ConstitutionPage } from "@/components/info-pages";

export const metadata: Metadata = { title: "Constitution" };

export default function Page() {
  return <ConstitutionPage  />;
}
