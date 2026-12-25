import type { Metadata } from "next";
import { ServicesHub } from "@/components/service-pages";
import { servicesIndex } from "@/lib/services";

export const metadata: Metadata = { title: servicesIndex.title, description: servicesIndex.description };

export default function Page() {
  return <ServicesHub />;
}
