"use client";

import { useSyncExternalStore } from "react";

const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
const never = () => () => {};

/** Days until a festival starts, 0 while it is on, and -1 once it is over. Not known until the page is open, as the page is built only once. */
export function useDaysToGo(start: string, end: string) {
  const now = useSyncExternalStore(never, today, () => "");
  if (!now) return null;
  return now > end ? -1 : now >= start ? 0 : Math.round((Date.parse(start) - Date.parse(now)) / 864e5);
}

/** The stub of a festival's ticket. */
export function TicketStub({ start, end, edition }: { start: string; end: string; edition: string }) {
  const days = useDaysToGo(start, end);
  return <p className="fest-stub">{days === null ? <b>{edition}</b>
    : days > 0 ? <><b>{days}</b> {days === 1 ? "day to go" : "days to go"}</>
    : days === 0 ? <><b>Now</b> it’s on</>
    : <><b>{edition}</b> that’s a wrap</>}</p>;
}

/** Register while there is still time; after that, just the festival's site. */
export function FestLink({ title, edition, href, register, start, end }: { title: string; edition: string; href: string; register?: string; start: string; end: string }) {
  const days = useDaysToGo(start, end);
  const open = register && days !== null && days >= 0;
  return <a className="campus-button" href={open ? register : href} rel="noopener">{open ? `Register for ${title} ${edition}` : `Visit the ${title} site`}</a>;
}
