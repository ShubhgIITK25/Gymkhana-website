import type { Metadata } from "next";
import { LeadershipPage } from "@/components/leadership-page";

export const metadata: Metadata = {
  title: "Leadership",
  description: "Who leads the Students’ Gymkhana of IIT Kanpur this year: executives, Senate office bearers, conveners, cell heads and festival coordinators.",
};

export default function Page() {
  return <LeadershipPage />;
}
