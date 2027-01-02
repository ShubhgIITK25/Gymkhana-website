import type { Metadata } from "next";
import { SupportPage } from "@/components/support-page";

export const metadata: Metadata = { title: "Support & Contact" };

export default function Page() {
  return <SupportPage />;
}
