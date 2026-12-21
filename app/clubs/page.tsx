import type { Metadata } from "next";
import { ClubsIndex } from "@/components/bodies-pages";

export const metadata: Metadata = { title: "Clubs, Hobby Groups, Societies & Teams" };

export default function Page() {
  return <ClubsIndex />;
}
