import type { Metadata } from "next";
import { CoshaPage } from "@/components/cosha-page";

export const metadata: Metadata = {
  title: "CoSHA",
  description: "The Council of Students for Hostel Affairs: find your hall’s committee and warden, see how to raise a hostel problem, and who sits on CoSHA.",
};

export default function Page() {
  return <CoshaPage />;
}
