import { HomeScripts } from "@/components/home-scripts";
import { InlineScript } from "@/components/inline-script";
import { OriginalHome } from "@/components/original-home";
import { OriginalFooter } from "@/components/site-footer";
import { OriginalHeader } from "@/components/site-header";
import { asset } from "@/lib/original-assets";
import { splashScript } from "@/lib/original-scripts";
import "./coolor.css";

export default function Home() {
  return <>
    <div className="original coolor">
      <dialog id="gymkhana-splash" className="gymkhana-splash" aria-label="Students' Gymkhana IIT Kanpur" suppressHydrationWarning>
        {/* eslint-disable-next-line @next/next/no-img-element -- as in usf_homepage.html */}
        <img className="gymkhana-splash__logo" src={asset("Hand-lettered IIT Kanpur Gymkhana logo.png")} alt="Students' Gymkhana IIT Kanpur" width={1254} height={1254} loading="lazy" />
      </dialog>
      <InlineScript html={splashScript} />
      <OriginalHeader />
      <OriginalHome />
      <OriginalFooter />
    </div>
    <HomeScripts />
  </>;
}
