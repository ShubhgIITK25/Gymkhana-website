import type { Metadata } from "next";
import { AboutGymkhana } from "@/components/about-page";

export const metadata: Metadata = {
  title: "About the Gymkhana",
  description: "What the Students’ Gymkhana of IIT Kanpur is for, how the Senate, councils, cells and the Institute fit together, and where it represents students.",
};

export default function Page() {
  return <AboutGymkhana />;
}
