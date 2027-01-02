"use client";

import { useSyncExternalStore } from "react";
import { comingUp, datesOf, dayNumber, monthNames, today, type CalendarEvent } from "@/lib/calendar-dates";

const never = () => () => {};

/** The home page's events: the first four cards of the Events page, picked in the visitor's browser so that they move on by themselves. */
export function UpcomingEvents({ events, opens }: { events: CalendarEvent[]; opens: string }) {
  const day = useSyncExternalStore(never, today, () => null) ?? `${opens}-01`;
  const coming = comingUp(events, day);
  return <ul className="events-panel__list">{(coming.length ? coming : [...events].reverse()).slice(0, 4).map(event => <li key={event.id} className="events-panel__event">
    <span className="events-panel__date"><span className="events-panel__month">{monthNames[Number(event.start.slice(5, 7)) - 1].slice(0, 3)}</span>{" "}<span className="events-panel__day">{String(dayNumber(event.start)).padStart(2, "0")}</span></span>
    <div>
      <h3 className="events-panel__name">{event.title}</h3>
      <p className="events-panel__meta"><span><svg aria-hidden="true"><use href="#events-icon-clock" /></svg>{datesOf(event)}</span><span><svg aria-hidden="true"><use href="#events-icon-people" /></svg>{event.by}</span></p>
    </div>
  </li>)}</ul>;
}
