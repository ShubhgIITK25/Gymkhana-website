"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { FilterBar } from "@/components/filter-bar";
import { ClockIcon, CloseIcon, ExternalIcon, PinIcon } from "@/components/icons";
import { longDate, shortDate, shortTitle, type SenateMeeting } from "@/lib/senate";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const types = ["Agenda", "Minutes"];

/** "2026–27", from "2026-27". */
const tenure = (meeting: SenateMeeting) => meeting.academicYear.replace("-", "–");

/** "9:00 PM", from "21:00". */
function time(ist: string) {
  const [hour, minute] = ist.split(":");
  return `${Number(hour) % 12 || 12}:${minute} ${Number(hour) < 12 ? "AM" : "PM"}`;
}

/** The agenda and minutes of a meeting. An agenda without a file has only its text, which opens in a popup. */
function meetingDocuments({ records, related }: SenateMeeting) {
  const documents: { label: string; href?: string; items?: string[] }[] = records.flatMap(record => {
    if (record.type === "Agenda") return [{ label: "Agenda", href: record.folder, items: record.items }];
    const label = record.status === "Draft" ? "Draft minutes" : "Minutes";
    const links = (record.versions ?? []).flatMap(version => version.url ? [version.url.startsWith("/") ? base + version.url : version.url] : []);
    if (links.length === 0) return [{ label }];
    return links.map((href, index) => ({ label: links.length > 1 ? `${label} (version ${index + 1})` : label, href }));
  });
  return related ? [...documents, { label: "Open House minutes", href: related.url }] : documents;
}

/** Laid out as the events on the home page, with the documents below. */
function MeetingRow({ meeting, onAgenda }: { meeting: SenateMeeting; onAgenda: () => void }) {
  const [day, month] = shortDate(meeting.meetingDate).split(" ");
  const venue = meeting.venue?.replace(/ \(.*\)$/, "");
  const start = meeting.scheduledTimeIST ?? meeting.actualStartTimeIST;
  return <article className="session-row">
    <time className="session-date" dateTime={meeting.meetingDate}><span>{month}</span> <b>{day}</b></time>
    <div>
      <h3>{meeting.title}</h3>
      {(venue || start) && <p className="session-meta">
        {venue && <span><PinIcon />{venue}</span>}
        {start && <span><ClockIcon />{time(start)}</span>}
      </p>}
      <p className="session-links">{meetingDocuments(meeting).map(({ label, href, items }) => {
        const name = `${label}: ${meeting.title}`;
        if (href) return <a key={label} href={href} target="_blank" rel="noopener" aria-label={name}>{label}<ExternalIcon /></a>;
        if (items) return <button key={label} type="button" aria-haspopup="dialog" aria-label={name} onClick={onAgenda}>{label}</button>;
        return <span key={label}>{label}</span>;
      })}</p>
    </div>
  </article>;
}

/** The points of an agenda that has no file. */
function AgendaPopup({ meeting, onClose }: { meeting: SenateMeeting; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  // Closed before it is removed, so focus goes back to the button.
  useLayoutEffect(() => {
    const popup = dialog.current;
    popup?.showModal();
    return () => popup?.close();
  }, []);
  const agenda = meeting.records.find(record => record.type === "Agenda");
  return <dialog ref={dialog} className="agenda-popup" aria-label={`Agenda: ${meeting.title}`} onCancel={onClose} onClose={event => { if (!event.currentTarget.open) onClose(); }}
    onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <button type="button" className="agenda-close" aria-label="Close agenda" onClick={onClose}><CloseIcon /></button>
    <div>
      <h3>Agenda</h3>
      <ol>{agenda?.items?.map((item, index) => <li key={index}>{item}</li>)}</ol>
    </div>
  </dialog>;
}

export function SenateRecords({ meetings }: { meetings: readonly SenateMeeting[] }) {
  const years = [...new Set(meetings.map(tenure))];
  const [year, setYear] = useState(years[0]);
  const [type, setType] = useState("");
  const [query, setQuery] = useState("");
  const [opened, setOpened] = useState<SenateMeeting | null>(null);
  const term = query.trim().toLowerCase();
  const found = meetings.filter(meeting => {
    if (tenure(meeting) !== year) return false;
    if (type && !meeting.records.some(record => record.type === type)) return false;
    return [meeting.title, shortTitle(meeting), longDate(meeting.meetingDate), shortDate(meeting.meetingDate), meeting.meetingDate, meeting.academicYear, tenure(meeting), meeting.venue, meeting.note,
      ...meeting.records.flatMap(record => [record.type, record.status, ...(record.items ?? [])])].join(" ").toLowerCase().includes(term);
  });

  function reset() {
    setYear(years[0]);
    setType("");
    setQuery("");
  }

  return <div>
    <FilterBar label="Search and filter meetings" searchLabel="Search records" placeholder="Search meetings, dates, or agenda items…"
      query={query} onQuery={setQuery} filters={[
        { label: "Document Type", all: "All Types", options: types, value: type, onChange: setType },
        { label: "Tenure", options: years, value: year, onChange: setYear },
      ]} />
    <p className="sr-only" role="status">{found.length} {found.length === 1 ? "meeting" : "meetings"}</p>
    <div className="session-card">
      {found.map(meeting => <MeetingRow key={meeting.id} meeting={meeting} onAgenda={() => setOpened(meeting)} />)}
      {found.length === 0 && <div className="session-empty"><p>No meetings match the selected filters.</p><button type="button" onClick={reset}>Reset filters</button></div>}
    </div>
    {opened && <AgendaPopup key={opened.id} meeting={opened} onClose={() => setOpened(null)} />}
  </div>;
}
