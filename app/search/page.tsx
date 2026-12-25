import type { Metadata } from "next";
import { Suspense } from "react";
import { BodiesShell } from "@/components/bodies-shell";
import { SiteSearch } from "@/components/site-search";
import { searchIndex } from "@/lib/search-index";

export const metadata: Metadata = { title: "Search" };

export default function Page() {
  return <BodiesShell title="Search" description="Find a page, club, office, service or person on this site.">
    <Suspense fallback={null}><SiteSearch entries={searchIndex} /></Suspense>
  </BodiesShell>;
}
