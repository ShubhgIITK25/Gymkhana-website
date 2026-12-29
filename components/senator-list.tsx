"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ChevronDownIcon, CloseIcon, EnvelopeIcon, PhoneIcon, SearchIcon } from "@/components/icons";
import type { Batch, Senator } from "@/lib/office-holders";

function SenatorFilter({ label, options, value, onChange }: {
  label: "Batch" | "Year";
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menuId = `senator-${label.toLowerCase()}-menu`;

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return <div ref={container} className="senator-select"
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
    onKeyDown={event => { if (open && event.key === "Escape") close(); }}>
    <button ref={trigger} type="button" className="senator-trigger" data-active={!!value}
      aria-label={`Filter by ${label.toLowerCase()}: ${value || `All ${label}s`}`}
      aria-controls={menuId} aria-expanded={open} onClick={() => setOpen(!open)}>
      {value || label}<ChevronDownIcon strokeWidth={2} />
    </button>
    <div id={menuId} className="senator-menu" hidden={!open} role="group" aria-label={`${label} options`}>
      {["", ...options].map(option => <button key={option} type="button" aria-pressed={value === option}
        onClick={() => { onChange(option); close(); }}>
        {option || `All ${label}s`}
        {value === option && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>}
      </button>)}
    </div>
  </div>;
}

function initials(name: string) {
  const words = name.trim().split(/\s+/);
  return (words[0][0] + (words.length > 1 ? words.at(-1)![0] : "")).toUpperCase();
}

function SenatorContacts({ email, phone }: Pick<Senator, "email" | "phone">) {
  return <div className="senator-contacts">
    <div>
      <EnvelopeIcon />
      {email ? <a href={`mailto:${email}`}>{email}</a> : <span>Email unavailable</span>}
    </div>
    <div>
      <PhoneIcon />
      <span>{phone || "Phone unavailable"}</span>
    </div>
  </div>;
}

function useCardOrder(groups: { group: Batch; members: Senator[] }[]) {
  const grid = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState<string[]>([]);

  useLayoutEffect(() => {
    const cards = Array.from(grid.current!.querySelectorAll<HTMLElement>(".senate-group"));
    const twoColumns = window.matchMedia("(min-width: 768px)");
    const update = () => {
      if (!twoColumns.matches) {
        setOrder([]);
        return;
      }
      const sizes = cards.map(card => {
        const list = card.querySelector("ul")!;
        const rows = new Set(Array.from(list.children, item => item.getBoundingClientRect().top)).size;
        const height = card.querySelector("header")!.offsetHeight + list.offsetHeight;
        return { id: card.dataset.batch!, rows, height };
      }).sort((a, b) => b.rows - a.rows || b.height - a.height);

      // Keep an odd card from splitting a matching pair in the next row count.
      const pairs: string[] = [];
      const remaining: string[] = [];
      for (let i = 0; i < sizes.length; i++) {
        const card = sizes[i];
        const partner = sizes[i + 1];
        if (partner?.rows === card.rows) {
          pairs.push(card.id, partner.id);
          i++;
        } else {
          remaining.push(card.id);
        }
      }
      const next = [...pairs, ...remaining];
      setOrder(previous => previous.length === next.length && previous.every((id, i) => id === next[i])
        ? previous : next);
    };
    const observer = new ResizeObserver(update);
    for (const card of cards) {
      observer.observe(card.querySelector("ul")!);
      observer.observe(card.querySelector("header")!);
    }
    twoColumns.addEventListener("change", update);
    update();
    return () => {
      observer.disconnect();
      twoColumns.removeEventListener("change", update);
    };
  }, [groups]);

  const ordered = [...groups].sort((a, b) => order.indexOf(a.group.id) - order.indexOf(b.group.id));
  return { grid, ordered };
}

export function SenatorList({ batches, senators }: { batches: readonly Batch[]; senators: readonly Senator[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [profile, setProfile] = useState<{ senator: Senator; role: string } | null>(null);
  useEffect(() => {
    if (profile) dialog.current?.showModal();
  }, [profile]);
  const [batch, setBatch] = useState("");
  const [year, setYear] = useState("");
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const programmes = Array.from(new Set(batches.flatMap(group => group.programmes)));
  const years = Array.from(new Set(batches.map(group => group.filter).filter(value => /^Y\d+$/.test(value)))).sort();
  const groups = useMemo(() => batches
    .filter(group => !batch || group.programmes.includes(batch))
    .filter(group => !year || group.filter === year)
    .map(group => ({
      group,
      members: senators.filter(senator => senator.batch === group.id && senator.name.toLowerCase().includes(term)),
    }))
    .filter(({ members }) => members.length > 0), [batches, senators, batch, year, term]);
  const { grid, ordered } = useCardOrder(groups);

  return <div className="senators">
    <div className="senator-filters" role="group" aria-label="Search and filter senators">
      <div className="senator-search">
        <SearchIcon strokeWidth={2} />
        <input type="text" aria-label="Search senators by name" placeholder="Search senators by name..."
          value={query} onChange={event => setQuery(event.target.value)} />
        {query && <button type="button" aria-label="Clear search text" onClick={() => setQuery("")}>
          <CloseIcon />
        </button>}
      </div>
      <div className="senator-options">
        <SenatorFilter label="Batch" options={programmes} value={batch} onChange={setBatch} />
        <SenatorFilter label="Year" options={years} value={year} onChange={setYear} />
        {(batch || year || term) && <button className="senator-clear" type="button" aria-label="Clear all filters" onClick={() => {
          setBatch("");
          setYear("");
          setQuery("");
        }}><CloseIcon />Clear</button>}
      </div>
    </div>
    <div ref={grid} className="senate-groups">
      {ordered.map(({ group, members }) => {
        const title = group.full.replace(/ \(including .*\)$/i, "");
        const subtitle = group.full.match(/\((including .*)\)$/i)?.[1];
        return <section key={group.id} data-batch={group.id} className="senate-group" aria-labelledby={`sg-${group.id}`}>
          <header>
            <div>
              <h3 id={`sg-${group.id}`}>{title}</h3>
              {subtitle && <p>{subtitle}</p>}
            </div>
            <span className="senator-count">{members.length} {members.length === 1 ? "Member" : "Members"}</span>
          </header>
          <ul>{members.map(senator => <li key={senator.id}>
            <button type="button" aria-haspopup="dialog" onClick={() => setProfile({ senator, role: group.full })}>
              {senator.name}
            </button>
          </li>)}</ul>
        </section>;
      })}
    </div>
    <dialog ref={dialog} className="senator-profile" aria-labelledby="senator-name"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div>
        <button type="button" className="senator-close" aria-label="Close profile" onClick={() => dialog.current?.close()}><CloseIcon /></button>
        {profile && <>
          <header>
            <span className="senator-initials" aria-hidden="true">{initials(profile.senator.name)}</span>
            <div>
              <h3 id="senator-name">{profile.senator.name}</h3>
              <p>{profile.role}</p>
            </div>
          </header>
          <SenatorContacts email={profile.senator.email} phone={profile.senator.phone} />
        </>}
      </div>
    </dialog>
    {groups.length === 0 && <div className="senate-empty" role="status">
      <p>No senators match your search or filters.</p>
    </div>}
  </div>;
}
