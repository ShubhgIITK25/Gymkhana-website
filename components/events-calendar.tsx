"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { HoursGrid, MonthGrid } from "@/components/calendar-grid";
import { Choices, DayPicker, Dropdown, EventCards, EventDetails } from "@/components/calendar-parts";
import { CampusMedia } from "@/components/campus-media";
import { CardsIcon, ChevronLeftIcon, ChevronRightIcon, CloseIcon, DownloadIcon, GridIcon, SearchIcon, SlidersIcon } from "@/components/icons";
import { addDays, addMonths, dayTitle, isLong, monthTitle, rangeTitle, weekdayOf, weekOf, type CalendarEvent, type CalendarGroup, type CalendarType } from "@/lib/calendar-dates";
import { saveCalendar } from "@/lib/calendar-file";
import { whileMounted } from "@/lib/while-mounted";

/** Today in Kanpur, as 2027-01-09. Unknown while the page is being built, so the built page never holds a stale "today". */
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
const never = () => () => {};
const page = 10;
const spans = [["month", "Month"], ["week", "Week"], ["day", "Day"]] as const;

/**
 * The Gymkhana's calendar: its banner with the search box, and the panel below it. The layout follows usf.edu/calendar.
 * An address such as /events#takneek shows that event. Phones get the cards below the calendar as well.
 */
export function EventsCalendar({ title, description, photo, events, groups, types, opens }: {
  title: string; description: string; photo: { src: string; focus?: string }; events: CalendarEvent[]; groups: CalendarGroup[]; types: CalendarType[]; opens: string;
}) {
  const now = useSyncExternalStore(never, today, () => null);
  const [query, setQuery] = useState("");
  const [type, setType] = useState<string | null>(null);
  const [group, setGroup] = useState<string | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [view, setView] = useState<"grid" | "cards">("grid");
  const [span, setSpan] = useState<"month" | "week" | "day">("month");
  const [moved, setMoved] = useState<string | null>(null);
  const [limit, setLimit] = useState(page);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [detail, setDetail] = useState<CalendarEvent | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const place = useRef<number | null>(null);

  // The open event is the one named in the address, so the browser's back button closes it.
  useEffect(() => whileMounted(signal => {
    const follow = () => {
      const event = events.find(item => `#${item.id}` === location.hash) ?? null;
      if (event) place.current ??= window.scrollY;
      setDetail(event);
    };
    if (location.hash) follow();
    window.addEventListener("hashchange", follow, { signal });
  }), [events]);
  useLayoutEffect(() => {
    if (detail) top.current?.scrollIntoView({ behavior: "instant" });
    else if (place.current !== null) { window.scrollTo({ top: place.current, behavior: "instant" }); place.current = null; }
  }, [detail]);

  const ref = now ?? `${opens}-01`;
  const cursor = moved ?? ref;
  const groupOf = (event: CalendarEvent) => groups.find(item => item.id === event.group)!;
  const needle = query.trim().toLowerCase();
  const matches = events.filter(event => (!group || event.group === group) && (!type || event.type === type)
    && (!needle || `${event.title} ${event.by} ${groupOf(event).name} ${event.note ?? ""}`.toLowerCase().includes(needle)));

  // The cards start from today, or show one picked day, with long-running events after the rest. A search also looks through past events.
  const datedFirst = (list: CalendarEvent[], under = (event: CalendarEvent) => isLong(event)) => [...list.filter(event => !under(event)), ...list.filter(event => under(event))];
  const past = matches.filter(event => event.end < ref).reverse(), coming = datedFirst(matches.filter(event => event.end >= ref), event => isLong(event) && event.start < ref);
  const cards = date ? datedFirst(matches.filter(event => event.start <= date && event.end >= date)) : needle ? [...coming, ...past] : coming.length ? coming : past;
  const onlyPast = !date && coming.length === 0 && past.length > 0;

  const heading = [needle && `Results for “${query.trim()}”`, date && `${weekdayOf(date)}, ${dayTitle(date)}`, type && types.find(item => item.id === type)!.label, group && groups.find(item => item.id === group)!.label].filter(Boolean).join(" · ") || "All Events";
  const leave = () => { if (location.hash) history.pushState(null, "", location.pathname + location.search); setDetail(null); };
  const change = (apply: () => void) => { apply(); setLimit(page); place.current = null; if (detail) leave(); };
  const step = (count: number) => { setMoved(span === "month" ? addMonths(cursor, count) : addDays(cursor, count * (span === "week" ? 7 : 1))); setDate(null); };
  const showDay = (day: string) => { setMoved(day); setSpan("day"); };
  const gridTitle = span === "month" ? monthTitle(cursor) : span === "day" ? dayTitle(cursor) : rangeTitle(weekOf(cursor), addDays(weekOf(cursor), 6));
  const showCards = view === "cards" || needle !== "";

  const filters = <div className="cal-filters" id="cal-filters" data-open={filtersOpen || undefined}>
    <Dropdown label="Event Type" active={type !== null}>{close => <Choices all="All Events" items={types} value={type} onPick={id => { change(() => setType(id)); close(); }} />}</Dropdown>
    <Dropdown label="Date" active={date !== null}>{close => <DayPicker value={date} start={cursor} now={now} onCancel={close} onPick={day => { change(() => { setDate(day); setMoved(day); setSpan(day ? "day" : "month"); }); close(); }} />}</Dropdown>
    <Dropdown label="Categories" active={group !== null}>{close => <Choices all="All Categories" items={groups} value={group} onPick={id => { change(() => setGroup(id)); close(); }} />}</Dropdown>
  </div>;

  // On a phone the calendar's names are cut short, so the cards of the days it shows follow below it.
  const first = span === "month" ? addMonths(cursor, 0) : span === "week" ? weekOf(cursor) : cursor;
  const last = span === "month" ? addDays(addMonths(cursor, 1), -1) : span === "week" ? addDays(first, 6) : cursor;
  const inView = datedFirst(matches.filter(event => event.start <= last && event.end >= first));
  const listOf = (cards: CalendarEvent[]) => <>
    {onlyPast && cards.length > 0 && <p className="cal-note">Nothing is coming up here. These have passed.</p>}
    {cards.length === 0 && <p className="cal-note" role="status">No events found. Try another date, category or search.</p>}
    <EventCards events={cards.slice(0, limit)} groupOf={groupOf} />
    {cards.length > limit && <button type="button" className="campus-button cal-more" onClick={() => setLimit(limit + page)}>Load More Events</button>}
  </>;

  return <div className="cal" id="calendar" ref={top} data-detail={detail ? true : undefined}>
    <div className="cal-hero">
      {!detail && <div className="cal-hero-photo"><CampusMedia src={photo.src} focus={photo.focus} sizes="100vw" priority /></div>}
      <div className="cal-hero-inner">
        {!detail && <form className="cal-search" role="search" onSubmit={event => event.preventDefault()}>
          <input type="search" aria-label="Search for events" placeholder="Search for events" value={query} onChange={event => { setQuery(event.target.value); setLimit(page); }} /><SearchIcon />
        </form>}
        <h1>{title}</h1>
        {detail ? filters : <>
          <p>{description}</p>
          <button type="button" className="cal-export" onClick={() => saveCalendar(matches, "gymkhana-calendar")}><DownloadIcon />Outlook/iCal</button>
        </>}
      </div>
    </div>

    <div className="cal-panel">
      {detail ? <EventDetails event={detail} group={groupOf(detail)} type={types.find(item => item.id === detail.type)} onBack={leave}
        onGroup={() => change(() => { setGroup(detail.group); setType(null); setDate(null); setQuery(""); setView("cards"); })}
        onType={() => change(() => { setType(detail.type!); setGroup(null); setDate(null); setQuery(""); setView("cards"); })} />
      : <>
        <div className="cal-head">
          <h2>{heading}</h2>
          <button type="button" className="cal-filter-toggle" aria-expanded={filtersOpen} aria-controls="cal-filters" onClick={() => setFiltersOpen(!filtersOpen)}>{filtersOpen ? <CloseIcon /> : <SlidersIcon />}Filter</button>
          {filters}
          <div className="cal-views" role="group" aria-label="Show as">
            <button type="button" aria-label="Cards" title="Cards" aria-pressed={showCards} onClick={() => setView("cards")}><CardsIcon /></button>
            <button type="button" aria-label="Calendar" title="Calendar" aria-pressed={!showCards} onClick={() => { setView("grid"); setQuery(""); }}><GridIcon /></button>
          </div>
        </div>
        {showCards ? listOf(cards) : <>
          <div>
            <div className="cal-toolbar">
              <h3 aria-live="polite">{gridTitle}</h3>
              <button type="button" className="cal-today" disabled={cursor === ref} onClick={() => { setMoved(null); setDate(null); }}>Today</button>
              <div className="cal-buttons" role="group" aria-label="Length">{spans.map(([value, label]) => <button type="button" key={value} aria-pressed={span === value} onClick={() => { setSpan(value); setDate(null); }}>{label}</button>)}</div>
              <div className="cal-buttons"><button type="button" aria-label={`Previous ${span}`} onClick={() => step(-1)}><ChevronLeftIcon /></button><button type="button" aria-label={`Next ${span}`} onClick={() => step(1)}><ChevronRightIcon /></button></div>
            </div>
            {span === "month" ? <MonthGrid cursor={cursor} events={matches} now={now} onDay={showDay} />
              : <HoursGrid first={span === "week" ? weekOf(cursor) : cursor} count={span === "week" ? 7 : 1} events={matches} now={now} onDay={showDay} />}
          </div>
          <div className="cal-phone">
            {listOf(span === "month" && !moved ? cards : inView)}
          </div>
        </>}
      </>}
    </div>
  </div>;
}
