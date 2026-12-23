"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/lib/navigation";

const isWide = () => window.matchMedia("(min-width: 1001px)").matches;

/** The home page's own bar: over the photograph at the top, solid once the page scrolls, a full-screen menu on small screens. */
export function HomeNav() {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element;
      if (root.current?.contains(target) && !target.closest("a")) return;
      setOpen(null); setMenu(false);
    };
    const wide = window.matchMedia("(min-width: 1001px)");
    const onWide = () => { setMenu(false); setOpen(null); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
      wide.removeEventListener("change", onWide);
    };
  }, []);

  // The page behind the small-screen menu does not scroll.
  useEffect(() => {
    if (!menu) return;
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = ""; };
  }, [menu]);

  return <div ref={root} className="gn" role="navigation" aria-label="Main navigation" data-solid={solid || menu || undefined} data-menu={menu || undefined}
    onKeyDown={event => {
      if (event.key !== "Escape") return;
      if (open) { root.current?.querySelector<HTMLButtonElement>('.gn-group > [aria-expanded="true"]')?.focus(); setOpen(null); }
      else if (menu) { setMenu(false); toggle.current?.focus(); }
    }}>
    <Link className="gn-brand" href="/" aria-current="page" aria-label="Students’ Gymkhana, IIT Kanpur: home">
      <Image src="/content/images/brand/gymkhana.png" alt="" width={104} height={104} preload />
      <span>Students’ Gymkhana, IIT Kanpur</span>
    </Link>
    <button ref={toggle} type="button" className="gn-toggle" aria-expanded={menu} aria-controls="gn-list" onClick={() => { setMenu(!menu); setOpen(null); }}>
      {menu ? "Close" : "Menu"}<i aria-hidden="true" />
    </button>
    <ul id="gn-list" className="gn-list">
      {navigation.map(group => {
        const expanded = open === group.label;
        const id = `gn-${group.label.toLowerCase().replace(/[^a-z]+/g, "-")}`;
        return <li key={group.label} className="gn-group"
          onPointerEnter={event => { if (event.pointerType === "mouse" && isWide()) setOpen(group.label); }}
          onPointerLeave={event => { if (event.pointerType === "mouse" && isWide() && !event.currentTarget.contains(document.activeElement)) setOpen(null); }}
          onBlur={event => { if (isWide() && !event.currentTarget.contains(event.relatedTarget)) setOpen(null); }}>
          <button type="button" aria-expanded={expanded} aria-controls={id}
            onClick={() => setOpen(expanded ? null : group.label)}
            onKeyDown={event => {
              if (event.key !== "ArrowDown") return;
              event.preventDefault(); setOpen(group.label);
              requestAnimationFrame(() => document.getElementById(id)?.querySelector("a")?.focus());
            }}>
            {group.label}<svg viewBox="0 0 12 8" width="12" height="8" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M1.5 1.5 6 6l4.5-4.5" /></svg>
          </button>
          <div id={id} className="gn-panel" data-open={expanded || undefined} inert={!expanded}><ul>
            {group.links.map(([label, href]) => <li key={label}><Link href={href}>{label}</Link></li>)}
          </ul></div>
        </li>;
      })}
    </ul>
  </div>;
}
