import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ServicePageView } from "@/components/service-pages";
import { serviceBySlug, serviceSlugs } from "@/lib/services";

export function generateStaticParams() {
  return serviceSlugs.map(slug => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  if (!serviceSlugs.includes(slug)) return {};
  const page = serviceBySlug(slug);
  return { title: page.title, description: page.description };
}

async function Content({ params }: Params) {
  const { slug } = await params;
  if (!serviceSlugs.includes(slug)) notFound();
  return <ServicePageView slug={slug} />;
}

// The slug is read inside Suspense so the page shell can be shown instantly.
export default function Page({ params }: Params) {
  return <Suspense fallback={null}><Content params={params} /></Suspense>;
}
