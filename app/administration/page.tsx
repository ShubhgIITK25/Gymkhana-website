import type { Metadata } from "next";
import { AdministrationPage } from "@/components/info-pages";

export const metadata: Metadata = { title: "Faculty Advisors & Administration" };

export default function Page() {
  return <AdministrationPage  />;
}
