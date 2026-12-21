import type { Metadata } from "next";
import { ArchivePage } from "@/components/info-pages";

export const metadata: Metadata = { title: "Past Office Bearers Archive" };

export default function Page() {
  return <ArchivePage  />;
}
