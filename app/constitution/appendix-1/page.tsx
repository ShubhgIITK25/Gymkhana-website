import type { Metadata } from "next";
import { AppendixOnePage } from "@/components/appendix-pages";

export const metadata: Metadata = { title: "Constitution Appendix I" };

export default function Page() {
  return <AppendixOnePage />;
}
