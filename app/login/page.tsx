import type { Metadata } from "next";
import { LoginPage } from "@/components/info-pages";

export const metadata: Metadata = { title: "Student Login" };

export default function Page() {
  return <LoginPage  />;
}
