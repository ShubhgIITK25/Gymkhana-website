import { ClubPage } from "@/components/bodies-pages";
import { clubsOf } from "@/lib/bodies";

export function generateStaticParams() {
  const list = clubsOf("snt");
  return list.length ? list.map(club => ({ slug: club.slug })) : [{ slug: "none" }];
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ClubPage council="snt" slug={slug} />;
}
