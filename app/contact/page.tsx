import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Support & Contact" };

/** Contact is now part of Support & Contact. This keeps old links to it working. */
export default function Page() {
  redirect("/grievances");
}
