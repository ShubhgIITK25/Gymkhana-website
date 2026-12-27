import type { Metadata } from "next";
import { HallOfFame } from "@/components/hall-of-fame";

export const metadata: Metadata = { title: "Hall of Fame", description: "Student awards, Inter-IIT results and the General Championship." };

export default function Page() {
  return <HallOfFame />;
}
