import type { Metadata } from "next";
import { SenatePage } from "@/components/info-pages";

export const metadata: Metadata = { title: "Students’ Senate" };

export default function Page() {
  return <SenatePage  />;
}
