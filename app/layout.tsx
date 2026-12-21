import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Students’ Gymkhana · IIT Kanpur", template: "%s · Students’ Gymkhana" },
  description: "Explore student councils, campus life, events, and resources at Students’ Gymkhana, IIT Kanpur.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
