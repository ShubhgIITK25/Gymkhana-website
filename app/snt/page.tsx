import type { Metadata } from "next";
import { CouncilPage } from "@/components/bodies-pages";

export const metadata: Metadata = { title: "Science & Technology Council" };

export default function Page() {
  return <CouncilPage slug="snt" />;
}
