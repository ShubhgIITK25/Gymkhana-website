import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import "./theme.css";
import "./globals.css";
import "./site-header.css";
import "./site-footer.css";
import "./home-page.css";
import "./campus-life.css";
import "./campus2.css";
import "./page-banner.css";
import "./club-deck.css";
import "./club-tiles.css";
import "./council-theme.css";
import "./slider.css";
import "./council-blocks.css";
import "./interhall.css";
import "./rules.css";
import "./services.css";
import "./search.css";

export const metadata: Metadata = {
  title: { default: "Students’ Gymkhana · IIT Kanpur", template: "%s · Students’ Gymkhana" },
  description: "Explore student councils, campus life, events, and resources at Students’ Gymkhana, IIT Kanpur.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth" className={fontVariables}><body>{children}</body></html>;
}
