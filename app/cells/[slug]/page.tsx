import { Suspense } from "react";
import { CellPage } from "@/components/bodies-pages";
import { cells } from "@/lib/bodies";

export function generateStaticParams() {
  return cells.map(cell => ({ slug: cell.slug }));
}

type Params = { params: Promise<{ slug: string }> };

async function Content({ params }: Params) {
  const { slug } = await params;
  return <CellPage slug={slug} />;
}

// The slug is read inside Suspense so the page shell can be shown instantly.
export default function Page({ params }: Params) {
  return <Suspense fallback={null}><Content params={params} /></Suspense>;
}
