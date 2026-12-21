import type { Metadata } from "next";
import "./globals.css";
import "./fonts.css";
import "./campus-life.css";
import "./home.css";
import "./home2.css";
import "./campus2.css";
import "./bodies2.css";
import "./campus3.css";
import "./info2.css";
import "./chrome.css";

export const metadata: Metadata = {
  title: { default: "Students’ Gymkhana · IIT Kanpur", template: "%s · Students’ Gymkhana" },
  description: "Explore student councils, campus life, events, and resources at Students’ Gymkhana, IIT Kanpur.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
