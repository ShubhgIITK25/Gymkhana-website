"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { announcements, navigation } from "@/lib/navigation";
import { brandLogo } from "@/lib/brand";
import { Wordmark } from "@/components/wordmark";

export function Navigation({ alwaysVisible = false, council }: { alwaysVisible?: boolean; council?: string }) {
  const [visible, setVisible] = useState(false);
  const [nearTop, setNearTop] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 28);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const inNav = event.target instanceof Node && nav.current?.contains(event.target);
      const reveal = event.clientY <= 32 || !!inNav;
      setNearTop(reveal);
      if (!reveal && !nav.current?.contains(document.activeElement)) setOpenMenu(null);
    };
    const onPointerOut = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && !event.relatedTarget) setNearTop(false);
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!nav.current?.contains(target) || target.closest("a")) setOpenMenu(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        nav.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
        setOpenMenu(null);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerout", onPointerOut);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <nav ref={nav} aria-label="Main navigation" className={`site-nav${visible || nearTop || alwaysVisible ? " show" : ""}`}>
      <Link className="mark" href="/" aria-label="Students’ Gymkhana, IIT Kanpur: home" data-lockup={brandLogo(council).endsWith("gymkhana.png") || undefined}>
        {brandLogo(council).endsWith("gymkhana.png") && <Wordmark className="mark-word" />}
        <Image className="mark-logo" src={brandLogo(council)} alt="" width={162} height={162} priority />
      </Link>
      <Link className="nav-home" href="/" aria-current={pathname === "/" ? "page" : undefined} onPointerEnter={() => setOpenMenu(null)}>Home</Link>
      {navigation.map((group) => {
        const expanded = openMenu === group.label;
        const menuId = `nav-${group.label.toLowerCase().replaceAll(" ", "-")}`;
        return (
          <div
            className="nav-group"
            key={group.label}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setOpenMenu(group.label);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse" && !event.currentTarget.contains(document.activeElement)) {
                setOpenMenu(null);
              }
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
            }}
          >
            <button
              type="button"
              className="nav-trigger"
              aria-expanded={expanded}
              aria-controls={menuId}
              onClick={() => setOpenMenu(expanded ? null : group.label)}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  setOpenMenu(group.label);
                  requestAnimationFrame(() => document.getElementById(menuId)?.querySelector("a")?.focus());
                }
              }}
            >
              {group.label}<span className="nav-chevron" aria-hidden="true" />
            </button>
            <div id={menuId} className={`nav-dropdown${expanded ? " is-open" : ""}`} inert={!expanded}>
              {group.links.map(([label, href]) => (
                <Link href={href} key={label} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
              ))}
            </div>
          </div>
        );
      })}
    </nav>
  );
}

export function NewsStrip() {
  const [index, setIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const item = announcements[index];
  useEffect(() => {
    if (dismissed) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % announcements.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [dismissed]);
  return (
    <div id="news" style={{ scrollMarginTop: 105 }}>
      {!dismissed && <div className="news">
        <span className="tag">Latest news</span>
        <p key={index} className="news-copy" aria-live="polite" aria-atomic="true"><b>{item.date}</b><Link href={item.href}>{item.text}</Link></p>
        <button type="button" aria-label="Previous news" onClick={() => setIndex((index + announcements.length - 1) % announcements.length)}>←</button>
        <button type="button" aria-label="Next news" onClick={() => setIndex((index + 1) % announcements.length)}>→</button>
        <button type="button" className="dismiss" aria-label="Dismiss announcements" onClick={() => setDismissed(true)}>×</button>
      </div>}
    </div>
  );
}
