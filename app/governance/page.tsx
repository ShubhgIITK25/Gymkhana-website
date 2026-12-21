import type { Metadata } from "next";
import { GovernanceHub } from "@/components/info-pages";

export const metadata: Metadata = { title: "Governance" };

export default function Page() {
  return <GovernanceHub  />;
}
