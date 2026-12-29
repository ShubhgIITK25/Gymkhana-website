"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDownIcon, CloseIcon, SearchIcon } from "@/components/icons";

/** An empty value means no filter, which the menu shows as "all". Leave "all" out when one option is always chosen. */
type Filter = { label: string; all?: string; options: string[]; value: string; onChange: (value: string) => void };

function FilterMenu({ label, all, options, value, onChange }: Filter) {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menuId = `filter-${label.toLowerCase().replace(/\s+/g, "-")}-menu`;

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
      aria-label={`Filter by ${label.toLowerCase()}: ${value || all}`}
      aria-controls={menuId} aria-expanded={open} onClick={() => setOpen(!open)}>
      {value || label}<ChevronDownIcon strokeWidth={2} />
    </button>
    <div id={menuId} className="senator-menu" hidden={!open} role="group" aria-label={`${label} options`}>
      {(all ? ["", ...options] : options).map(option => <button key={option} type="button" aria-pressed={value === option}
        onClick={() => { onChange(option); close(); }}>
        {option || all}
        {value === option && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>}
      </button>)}
    </div>
  </div>;
}

/** The search box and filter menus above the senators and the meeting records. */
export function FilterBar({ label, searchLabel, placeholder, query, onQuery, filters, onClear }: {
  label: string;
  searchLabel: string;
  placeholder: string;
  query: string;
  onQuery: (query: string) => void;
  filters: Filter[];
  /** Leave out for a bar without a Clear button. */
  onClear?: () => void;
}) {
  return <div className="senator-filters" role="group" aria-label={label}>
    <div className="senator-search">
      <SearchIcon strokeWidth={2} />
      <input type="text" aria-label={searchLabel} placeholder={placeholder}
        value={query} onChange={event => onQuery(event.target.value)} />
      {query && <button type="button" aria-label="Clear search text" onClick={() => onQuery("")}>
        <CloseIcon />
      </button>}
    </div>
    <div className="senator-options">
      {filters.map(filter => <FilterMenu key={filter.label} {...filter} />)}
      {onClear && (query.trim() || filters.some(filter => filter.value)) && <button className="senator-clear" type="button" aria-label="Clear all filters" onClick={onClear}>
        <CloseIcon />Clear
      </button>}
    </div>
  </div>;
}
