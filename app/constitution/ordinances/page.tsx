import type { Metadata } from "next";
import { OrdinancesPage } from "@/components/appendix-pages";

export const metadata: Metadata = { title: "Ordinances" };

export default function Page() {
  return <OrdinancesPage />;
}
