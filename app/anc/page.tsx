import type { Metadata } from "next";
import { CouncilPage } from "@/components/bodies-pages";

export const metadata: Metadata = { title: "Academics & Career Council" };

export default function Page() {
  return <CouncilPage slug="anc" />;
}
