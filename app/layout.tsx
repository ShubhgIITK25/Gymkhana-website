import type { Metadata } from "next";
import "./globals.css";
import "./fonts.css";
import "./campus-life.css";
import "./home.css";
import "./home2.css";
import "./home-open.css";
import "./campus2.css";
import "./club-deck.css";
import "./club-tiles.css";
import "./council-theme.css";
import "./hero-art.css";
import "./slider.css";
import "./hanging-photos.css";
import "./council-blocks.css";
import "./intro.css";
import "./interhall.css";
import "./rules.css";
import "./services.css";

export const metadata: Metadata = {
  title: { default: "Students’ Gymkhana · IIT Kanpur", template: "%s · Students’ Gymkhana" },
  description: "Explore student councils, campus life, events, and resources at Students’ Gymkhana, IIT Kanpur.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
