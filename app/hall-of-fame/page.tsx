import type { Metadata } from "next";
import { HallOfFamePage } from "@/components/info-pages";

export const metadata: Metadata = { title: "Hall of Fame" };

export default function Page() {
  return <HallOfFamePage view="hub" />;
}
