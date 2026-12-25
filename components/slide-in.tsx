"use client";

import { useEffect, useRef } from "react";

/** A list item or block that rises into place the first time it is scrolled to. Without scripts or motion it is simply there. */
export function SlideIn({ as: Tag = "div", className = "", delay = 0, children }: { as?: "div" | "li"; className?: string; delay?: number; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.dataset.shown = "";
      observer.disconnect();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <Tag ref={ref as React.Ref<never>} className={`slide-in ${className}`} style={{ "--slide-delay": `${delay}ms` } as React.CSSProperties}>{children}</Tag>;
}
