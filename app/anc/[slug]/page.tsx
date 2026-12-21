import { entityTitle } from "@/lib/entities";

export function generateStaticParams() {
  return [{ slug: "research" }];
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <h1 className="placeholder-title">{entityTitle(slug)}</h1>;
}
