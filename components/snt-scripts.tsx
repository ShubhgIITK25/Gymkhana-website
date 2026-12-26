"use client";

import { useEffect, useState } from "react";
import { startCouncil } from "@/lib/original-scripts";
import { whileMounted } from "@/lib/while-mounted";

/** The home page's own movement on the council page: the banner, the slide-in cards and the filmstrip. */
export function CouncilScripts() {
  useEffect(() => whileMounted(startCouncil), []);
  return null;
}

/** Opens or closes every group in the list with this id. */
export function OpenAll({ list }: { list: string }) {
  const [open, setOpen] = useState(false);
  const toggle = () => {
    document.querySelectorAll<HTMLDetailsElement>(`#${list} details`).forEach(group => { group.open = !open; });
    setOpen(!open);
  };
  return <button className="button sa-open-all" type="button" aria-controls={list} aria-expanded={open} onClick={toggle}>{open ? "Close all" : "Show all coordinators"}</button>;
}
