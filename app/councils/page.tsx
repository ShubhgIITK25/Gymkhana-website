import type { Metadata } from "next";
import { CouncilsIndex } from "@/components/bodies-pages";

export const metadata: Metadata = { title: "All Councils" };

export default function Page() {
  return <CouncilsIndex />;
}
