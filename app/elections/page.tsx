import type { Metadata } from "next";
import { ElectionsPage } from "@/components/info-pages";

export const metadata: Metadata = { title: "Elections" };

export default function Page() {
  return <ElectionsPage  />;
}
