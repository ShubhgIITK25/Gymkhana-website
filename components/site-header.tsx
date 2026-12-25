"use client";

import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDownIcon, CloseIcon, MenuIcon, SearchIcon } from "@/components/icons";
import { navigation, popularSearches, type NavGroup } from "@/lib/navigation";

const SEARCH = "Search";

function Logo({ onNavigate }: { onNavigate?: () => void }) {
  return <Link className="site-logo" href="/" onClick={onNavigate}>
    <Image src="/content/images/brand/lockup.webp" alt="Students’ Gymkhana, IIT Kanpur: home" width={999} height={250} sizes="280px" priority />
  </Link>;
}

function SearchPanel({ onNavigate }: { onNavigate: () => void }) {
  const id = useId();
  return <>
    <Form className="site-search-form" action="/search" role="search" onSubmit={onNavigate}>
      <label className="sr-only" htmlFor={id}>Search this site</label>
      <input id={id} type="search" name="q" maxLength={100} placeholder="What are you looking for?" autoComplete="off" />
      <button type="submit" aria-label="Search"><SearchIcon /></button>
    </Form>
    <div className="site-search-popular">
      <h4>Popular pages:</h4>
      <ul className="site-menu-links">{popularSearches.map(([label, href]) => <li key={href}><Link href={href} onClick={onNavigate}>{label}</Link></li>)}</ul>
    </div>
  </>;
}

function MenuLinks({ group, pathname, onNavigate }: { group: NavGroup; pathname: string; onNavigate: () => void }) {
  return <ul className="site-menu-links">{group.links.map(([label, href]) => <li key={href}>
    <Link href={href} aria-current={pathname === href ? "page" : undefined} onClick={onNavigate}>{label}</Link>
  </li>)}</ul>;
}

/** The white bar at the top of every page: dropdowns on wide screens, a full-screen drawer on small ones. */
export function SiteHeader() {
  // The static build puts a slash at the end of each address.
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const [open, setOpen] = useState<string | null>(null);
  const [section, setSection] = useState<string | null>(null);
  const bar = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const id = useId();
  const close = () => setOpen(null);
  const closeDrawer = () => drawer.current?.close();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!bar.current?.contains(event.target as Node)) setOpen(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      bar.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
      setOpen(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    if (open === SEARCH) bar.current?.querySelector<HTMLInputElement>('.site-menu[data-open] input')?.focus();
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return <header className="site-header">
    <div className="site-header-inner">
      <Logo />
      <nav ref={bar} className="site-nav" aria-label="Main navigation" onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}>
        <ul className="site-nav-list">
          <li><Link className="site-nav-item" href="/about" aria-current={pathname === "/about" ? "page" : undefined} onClick={close}>About</Link></li>
          {[...navigation, null].map(group => {
            const label = group?.label ?? SEARCH;
            const expanded = open === label;
            const menuId = `${id}-${label.replace(/\W+/g, "-")}`;
            return <li key={label}>
              <button type="button" className="site-nav-item" aria-expanded={expanded} aria-controls={menuId}
                data-current={group?.links.some(([, href]) => href === pathname) || undefined}
                onClick={() => setOpen(expanded ? null : label)}>
                {group ? <>{label}<ChevronDownIcon /></> : <><span className="sr-only">{SEARCH}</span>{expanded ? <CloseIcon /> : <SearchIcon />}</>}
              </button>
              <div id={menuId} className="site-menu" data-open={expanded || undefined} inert={!expanded}>
                <h3><span>{group ? label : "Search this site"}</span></h3>
                {group ? <MenuLinks group={group} pathname={pathname} onNavigate={close} /> : <SearchPanel onNavigate={close} />}
              </div>
            </li>;
          })}
        </ul>
      </nav>
      <button type="button" className="site-drawer-button" aria-label="Open the menu" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}><MenuIcon /></button>
    </div>

    <dialog ref={drawer} className="site-drawer" aria-label="Main menu">
      <div className="site-drawer-top"><Logo onNavigate={closeDrawer} /><button type="button" className="site-drawer-button" aria-label="Close the menu" onClick={closeDrawer}><CloseIcon /></button></div>
      <ul className="site-drawer-list">
        <li><Link className="site-drawer-item" href="/about" onClick={closeDrawer}>About</Link></li>
        {[...navigation, null].map(group => {
          const label = group?.label ?? SEARCH;
          const expanded = section === label;
          const menuId = `${id}-m-${label.replace(/\W+/g, "-")}`;
          return <li key={label}>
            <button type="button" className="site-drawer-item" aria-expanded={expanded} aria-controls={menuId} onClick={() => setSection(expanded ? null : label)}>{label}{group ? <ChevronDownIcon /> : <SearchIcon />}</button>
            <div id={menuId} className="site-drawer-menu" hidden={!expanded}>
              {group ? <MenuLinks group={group} pathname={pathname} onNavigate={closeDrawer} /> : <SearchPanel onNavigate={closeDrawer} />}
            </div>
          </li>;
        })}
      </ul>
    </dialog>
  </header>;
}
