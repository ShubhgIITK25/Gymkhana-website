import type { Metadata } from "next";
import { GrievancesPage } from "@/components/info-pages";

export const metadata: Metadata = { title: "Grievances & Feedback" };

export default function Page() {
  return <GrievancesPage />;
}
