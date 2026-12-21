import type { Metadata } from "next";
import { PresidentsOfficePage } from "@/components/info-pages";

export const metadata: Metadata = { title: "President’s Office" };

export default function Page() {
  return <PresidentsOfficePage  />;
}
