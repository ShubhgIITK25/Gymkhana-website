import type { Metadata } from "next";
import { WebTeamPage } from "@/components/info-pages";

export const metadata: Metadata = { title: "Web Team" };

export default function Page() {
  return <WebTeamPage  />;
}
