import type { Metadata } from "next";
import { CellsIndex } from "@/components/bodies-pages";

export const metadata: Metadata = { title: "Independent Cells" };

export default function Page() {
  return <CellsIndex />;
}
