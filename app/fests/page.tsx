import type { Metadata } from "next";
import { FestsPage } from "@/components/fests-page";
import { festPage } from "@/lib/fests";

export const metadata: Metadata = { title: "Fests & Flagships", description: festPage.description };

export default function Page() {
  return <FestsPage />;
}
