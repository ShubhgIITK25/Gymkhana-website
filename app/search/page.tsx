import type { Metadata } from "next";
import { Suspense } from "react";
import { BodiesShell } from "@/components/bodies-shell";
import { SiteSearch } from "@/components/site-search";
import { searchIndex } from "@/lib/search-index";

export const metadata: Metadata = { title: "Search" };

export default function Page() {
  return <BodiesShell title="Search" description="" hideBanner>
    <div className="sp">
      <h1>Search</h1>
      <Suspense fallback={null}><SiteSearch entries={searchIndex} /></Suspense>
    </div>
  </BodiesShell>;
}
