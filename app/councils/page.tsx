import type { Metadata } from "next";
import { Navigation } from "@/components/home-interactions";
import { CouncilCards } from "@/components/council-cards";

export const metadata: Metadata = { title: "All Councils" };

export default function CouncilsPage() {
  return <>
    <Navigation alwaysVisible />
    <main className="directory-page">
      <section className="directory-hero">
        <span className="tag">Student bodies</span>
        <h1>All councils</h1>
        <p>Explore the four executive councils that shape student life at IIT Kanpur.</p>
      </section>
      <section className="directory-councils" aria-label="Council directory"><CouncilCards /></section>
    </main>
  </>;
}
