"use client";

import Link from "next/link";
import { useCallback, useLayoutEffect, useRef, useState } from "react";

type Item = { label: string; href: string; icon?: React.ReactNode };

/**
 * Tab bar with one highlight that slides between tabs.
 * It only moves when you open another tab: on a page change it starts from where the
 * previous page left it and glides to the new tab. Hovering does not move it.
 */
export function SectionTabs({ items, current, label }: { items: readonly Item[]; current?: string; label: string }) {
  const nav = useRef<HTMLElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);
  const key = `tabs-pill:${label}`;
  const from = useRef<{ x: number; w: number } | null | undefined>(undefined); // read once, so a repeated effect (dev strict mode) keeps the same start

  const place = useCallback((href: string | undefined, animate: boolean) => {
    const el = pill.current; const bar = nav.current;
    if (!el || !bar) return false;
    const link = href ? bar.querySelector<HTMLElement>(`a[data-href="${CSS.escape(href)}"]`) : null;
    if (!link) { el.style.opacity = "0"; return false; }
    el.style.transition = animate ? "" : "none";
    el.style.opacity = "1";
    el.style.width = `${link.offsetWidth}px`;
    el.style.transform = `translateX(${link.offsetLeft}px)`;
    return true;
  }, []);

  // On arrival: start from the previous page's position, then slide to this page's tab.
  useLayoutEffect(() => {
    const el = pill.current; if (!el) return;
    if (from.current === undefined) {
      try { from.current = JSON.parse(window.sessionStorage.getItem(key) ?? "null"); } catch { from.current = null; }
    }
    const previous = from.current;
    const link = current ? nav.current?.querySelector<HTMLElement>(`a[data-href="${CSS.escape(current)}"]`) : null;
    if (previous && link && (previous.x !== link.offsetLeft || previous.w !== link.offsetWidth)) {
      el.style.transition = "none"; el.style.opacity = "1";
      el.style.width = `${previous.w}px`; el.style.transform = `translateX(${previous.x}px)`;
      void el.offsetWidth; // commit the starting position before animating
      place(current, true);
    } else {
      place(current, false);
    }
    if (link) { try { window.sessionStorage.setItem(key, JSON.stringify({ x: link.offsetLeft, w: link.offsetWidth })); } catch { /* storage unavailable */ } }
    setReady(true);
  }, [current, key, place]);

  useLayoutEffect(() => {
    const bar = nav.current; if (!bar) return;
    let width = bar.clientWidth; // the observer reports once on start; only react to real size changes
    const observer = new ResizeObserver(() => {
      if (bar.clientWidth === width) return;
      width = bar.clientWidth; place(current, false);
    });
    observer.observe(bar);
    return () => observer.disconnect();
  }, [current, place]);

  return <div className="campus-tabs-wrap"><nav ref={nav} className="campus-tabs" aria-label={label} data-ready={ready || undefined}>
    <span ref={pill} className="campus-tabs-pill" aria-hidden="true" />
    {items.map(item => <Link key={item.href} href={item.href} data-href={item.href}
      aria-current={current === item.href ? "page" : undefined}>{item.icon}{item.label}</Link>)}
  </nav></div>;
}
