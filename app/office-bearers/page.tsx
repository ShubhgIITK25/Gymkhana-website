import type { Metadata } from "next";
import { OfficeBearersPage } from "@/components/info-pages";

export const metadata: Metadata = { title: "Office Bearers" };

export default function Page() {
  return <OfficeBearersPage />;
}
