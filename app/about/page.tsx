import type { Metadata } from "next";
import { AboutPage } from "@/components/info-pages";

export const metadata: Metadata = { title: "About Gymkhana" };

export default function Page() {
  return <AboutPage  />;
}
