"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { announcements, navigation } from "@/lib/navigation";

export function Navigation({ alwaysVisible = false }: { alwaysVisible?: boolean }) {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobilePath, setMobilePath] = useState(pathname);
  const [dark, setDark] = useState<boolean | null>(null);
  const nav = useRef<HTMLElement>(null);
  // A route change closes the menu without an effect: the flag only counts for the path it was opened on.
  const menuOpen = mobileOpen && mobilePath === pathname;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      try {
        const savedTheme = window.localStorage.getItem("gymkhana-theme");
        setDark(savedTheme === "dark" ? true : savedTheme === "light" ? false : prefersDark);
      } catch {
        setDark(prefersDark);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (dark === null) return;
    document.documentElement.classList.toggle("dark-theme", dark);
    try { window.localStorage.setItem("gymkhana-theme", dark ? "dark" : "light"); } catch { /* Theme remains usable when storage is unavailable. */ }
  }, [dark]);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 28);
      if (window.scrollY <= 28) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!nav.current?.contains(target)) {
        setOpenMenu(null);
        setMobileOpen(false);
      } else if (target.closest("a")) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        nav.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
        setOpenMenu(null);
        setMobileOpen(false);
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
    <nav ref={nav} aria-label="Main navigation" className={`site-nav${visible || alwaysVisible ? " show" : ""}`}>
      <Link className="mark" href="/" aria-label="IIT Kanpur, Students’ Gymkhana home"><Image src="/content/images/brand/iitk-seal.png" alt="" width={162} height={162} priority /></Link>
      <div className="nav-links">
        <Link className="nav-home" href="/" aria-current={pathname === "/" ? "page" : undefined} onPointerEnter={() => setOpenMenu(null)}>Home</Link>
        {navigation.map((group) => {
          const expanded = openMenu === group.label;
          const menuId = `nav-${group.label.toLowerCase().replaceAll(" ", "-")}`;
          const inGroup = group.links.some(([, href]) => pathname === href || (String(href) !== "/" && pathname.startsWith(`${href}/`)));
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
                data-current={inGroup || undefined}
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
                <p className="nav-dropdown-title" aria-hidden="true">{group.label}</p>
                {group.links.map(([label, href]) => (
                  <Link href={href} key={label} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <button className="theme-toggle" type="button" disabled={dark === null} onClick={() => setDark((current) => !current)} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} aria-pressed={dark === true}>
        <span aria-hidden="true">{dark ? "☀" : "☾"}</span><span className="theme-toggle-label">{dark ? "Light" : "Dark"}</span>
      </button>
      <button className="nav-menu" type="button" aria-expanded={menuOpen} aria-controls="nav-mobile-panel" onClick={() => { setMobilePath(pathname); setMobileOpen(!menuOpen); }}>
        <span className="nav-menu-bars" aria-hidden="true"><i /><i /><i /></span><span className="nav-menu-label">Menu</span>
      </button>
      <div id="nav-mobile-panel" className={`nav-mobile${menuOpen ? " is-open" : ""}`} inert={!menuOpen}>
        <Link className="nav-mobile-home" href="/" aria-current={pathname === "/" ? "page" : undefined}>Home</Link>
        {navigation.map((group) => <div className="nav-mobile-group" key={group.label}>
          <p>{group.label}</p>
          <div className="nav-mobile-links">
            {group.links.map(([label, href]) => <Link href={href} key={label} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}
          </div>
        </div>)}
      </div>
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
