import type { Metadata } from "next";
import { HallOfFamePage } from "@/components/info-pages";

export const metadata: Metadata = { title: "Awards & Honours" };

export default function Page() {
  return <HallOfFamePage view="awards" />;
}
