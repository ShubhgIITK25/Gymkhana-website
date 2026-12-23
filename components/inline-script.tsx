"use client";

/**
 * A script that runs while the server's HTML is being read, before the first paint. When React builds the
 * page in the browser instead (a client-side navigation) it is inert, which keeps React from warning.
 * Must stay a client component, so that `typeof window` is checked in the browser too.
 */
export function InlineScript({ html }: { html: string }) {
  return <script type={typeof window === "undefined" ? "text/javascript" : "text/plain"} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />;
}
