"use client";

import { useRouter } from "next/navigation";

/** The file draws this link as a <span role="link">, and its styles depend on that, so it stays one and is made to work. */
export function LinkSpan({ href, children }: { href: string; children: React.ReactNode }) {
  const router = useRouter();
  return <span role="link" tabIndex={0} onClick={() => router.push(href)} onKeyDown={event => { if (event.key === "Enter") router.push(href); }}>{children}</span>;
}
