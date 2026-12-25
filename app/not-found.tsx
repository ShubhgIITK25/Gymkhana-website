import type { Metadata } from "next";
import Link from "next/link";
import { BodiesShell } from "@/components/bodies-shell";
import { popularSearches } from "@/lib/navigation";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return <BodiesShell title="Page not found" description="This address does not lead anywhere on the site. It may have moved, or the link may be out of date." cta={{ label: "Go to the home page", href: "/" }} cta2={{ label: "Search the site", href: "/search" }}>
    <p className="search-count">You could also start with one of these pages.</p>
    <ul className="search-results">{popularSearches.map(([label, href]) => <li key={href}><Link href={href}><b>{label}</b></Link></li>)}</ul>
  </BodiesShell>;
}
