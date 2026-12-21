import type { Metadata } from "next";
import { CoshaPage } from "@/components/info-pages";

export const metadata: Metadata = { title: "COSHA" };

export default function Page() {
  return <CoshaPage  />;
}
