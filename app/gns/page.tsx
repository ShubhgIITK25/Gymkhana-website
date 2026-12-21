import type { Metadata } from "next";
import { CouncilPage } from "@/components/bodies-pages";

export const metadata: Metadata = { title: "Games & Sports Council" };

export default function Page() {
  return <CouncilPage slug="gns" />;
}
