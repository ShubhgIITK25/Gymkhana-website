import type { Metadata } from "next";
import { HallOfFamePage } from "@/components/info-pages";

export const metadata: Metadata = { title: "Inter-IIT Achievements" };

export default function Page() {
  return <HallOfFamePage view="inter-iit" />;
}
