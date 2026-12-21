"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { announcements, navigation } from "@/lib/navigation";

export function Navigation() {
  const [visible, setVisible] = useState(false);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const closeMenus = (except?: HTMLDetailsElement | null) => {
      nav.current?.querySelectorAll("details").forEach((menu) => {
        if (menu !== except) menu.open = false;
      });
    };
    const onScroll = () => {
      setVisible(window.scrollY > 28);
      if (window.scrollY <= 28) closeMenus();
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element;
      closeMenus(target.closest("nav summary")?.parentElement as HTMLDetailsElement | null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const openMenu = nav.current?.querySelector("details[open]");
        openMenu?.querySelector("summary")?.focus();
        closeMenus();
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <nav ref={nav} aria-label="Main navigation" className={visible ? "show" : ""}>
      <Link className="mark" href="/">IITK</Link>
      <Link href="/" aria-current="page">Home</Link>
      {navigation.map((group) => (
        <details key={group.label}>
          <summary>{group.label}</summary>
          <div>{group.links.map(([label, href]) => (
            <Link href={href} key={label}>{label}</Link>
          ))}</div>
        </details>
      ))}
    </nav>
  );
}

export function NewsStrip() {
  const [index, setIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const item = announcements[index];
  return (
    <div id="news" style={{ scrollMarginTop: 105 }}>
      {!dismissed && <div className="news">
        <span className="tag">Latest news</span>
        <p aria-live="polite" aria-atomic="true"><b>{item.date}</b><Link href={item.href}>{item.text}</Link></p>
        <button type="button" aria-label="Previous news" onClick={() => setIndex((index + announcements.length - 1) % announcements.length)}>←</button>
        <button type="button" aria-label="Next news" onClick={() => setIndex((index + 1) % announcements.length)}>→</button>
        <button type="button" className="dismiss" aria-label="Dismiss announcements" onClick={() => setDismissed(true)}>×</button>
      </div>}
    </div>
  );
}
