import type { Metadata } from "next";
import { SenateManualPage } from "@/components/appendix-pages";

export const metadata: Metadata = { title: "Senate Manual" };

export default function Page() {
  return <SenateManualPage />;
}
