import type { Metadata } from "next";
import { LeadershipArchive } from "@/components/leadership-page";

export const metadata: Metadata = {
  title: "Office Bearers Archive",
  description: "Presidents, Chairpersons of the Students’ Senate and General Secretaries of the Students’ Gymkhana, IIT Kanpur, year by year.",
};

export default function Page() {
  return <LeadershipArchive />;
}
