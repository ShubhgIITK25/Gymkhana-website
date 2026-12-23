import { Suspense } from "react";
import { WingPage } from "@/components/bodies-pages";
import { cells } from "@/lib/bodies";

export function generateStaticParams() {
  return cells.flatMap(cell => cell.wings.map(wing => ({ slug: cell.slug, wing: wing.slug })));
}

type Params = { params: Promise<{ slug: string; wing: string }> };

async function Content({ params }: Params) {
  const { slug, wing } = await params;
  return <WingPage cell={slug} slug={wing} />;
}

// The slugs are read inside Suspense so the page shell can be shown instantly.
export default function Page({ params }: Params) {
  return <Suspense fallback={null}><Content params={params} /></Suspense>;
}
