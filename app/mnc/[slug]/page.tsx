import { Suspense } from "react";
import { ClubPage } from "@/components/bodies-pages";
import { clubsOf } from "@/lib/bodies";

export function generateStaticParams() {
  const list = clubsOf("mnc");
  return list.length ? list.map(club => ({ slug: club.slug })) : [{ slug: "none" }];
}

type Params = { params: Promise<{ slug: string }> };

async function Content({ params }: Params) {
  const { slug } = await params;
  return <ClubPage council="mnc" slug={slug} />;
}

// The slug is read inside Suspense so the page shell can be shown instantly.
export default function Page({ params }: Params) {
  return <Suspense fallback={null}><Content params={params} /></Suspense>;
}
