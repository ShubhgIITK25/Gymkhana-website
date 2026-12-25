import type { Metadata } from "next";
import { StatutesPage } from "@/components/appendix-pages";

export const metadata: Metadata = { title: "Statutes" };

export default function Page() {
  return <StatutesPage />;
}
