import type { Metadata } from "next";
import { CellsIndex } from "@/components/cells-page";

export const metadata: Metadata = { title: "Independent Cells" };

export default function Page() {
  return <CellsIndex />;
}
