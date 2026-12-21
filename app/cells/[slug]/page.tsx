import { CellPage } from "@/components/bodies-pages";
import { cells } from "@/lib/bodies";

export function generateStaticParams() {
  return cells.map(cell => ({ slug: cell.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <CellPage slug={slug} />;
}
