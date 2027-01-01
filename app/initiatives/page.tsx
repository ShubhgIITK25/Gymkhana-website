import type { Metadata } from "next";
import { CampusShell } from "@/components/campus-shell";
import { InitiativeGrid } from "@/components/initiatives-page";

export const metadata: Metadata = { title: "Key Works & Initiatives" };

export default function Page() {
  return <CampusShell current="/initiatives" more={false} banner={<></>}>
    <InitiativeGrid />
  </CampusShell>;
}
