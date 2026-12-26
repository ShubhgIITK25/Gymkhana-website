import type { Metadata } from "next";
import { SntAbout } from "@/components/snt-about";

export const metadata: Metadata = {
  title: "Science & Technology Council",
  description: "About the Science and Technology Council of IIT Kanpur: its team, its clubs, societies and teams with their coordinators, Takneek, results and coming events.",
};

export default function Page() {
  return <SntAbout />;
}
