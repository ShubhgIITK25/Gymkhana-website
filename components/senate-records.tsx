"use client";

import { useEffect, useState } from "react";
import { SearchIcon } from "@/components/icons";
import { longDate, type SenateMeeting, type SenateRecord } from "@/lib/senate";

const types = ["All", "Notice", "Agenda", "Minutes", "Resolution"];

function time(ist: string) {
  const [hour, minute] = ist.split(":");
  return `${Number(hour) % 12 || 12}:${minute} ${Number(hour) < 12 ? "AM" : "PM"} IST`;
}

function publication(record: Pick<SenateRecord, "status" | "publishedDate">) {
  return record.publishedDate ? `${record.status} · Published ${longDate(record.publishedDate)}` : record.status;
}

function RecordDetails({ record }: { record: SenateRecord }) {
  const { versions } = record;
  return <div className="senate-record">
    <h4>{record.type}</h4>
    {versions ? versions.map((version, index) => <div key={index}>
      <p>{publication(version)}</p>
      {version.url
        ? <a href={version.url}>View minutes{versions.length > 1 && ` · Version ${index + 1}`}</a>
        : <p>Attachment only</p>}
    </div>) : <p>{publication(record)}</p>}
    {record.title && <p>{record.title}</p>}
    {record.minutes && <a href={record.minutes}>View the draft minutes containing this resolution</a>}
    {record.folder && <a href={record.folder}>Supporting documents folder</a>}
    {record.items && <ol>{record.items.map((item, index) => <li key={index}>{item}</li>)}</ol>}
  </div>;
}

function MeetingDetails({ meeting, records }: { meeting: SenateMeeting; records: SenateRecord[] }) {
  const { scheduledTimeIST, actualStartTimeIST, venue, related } = meeting;
  return <details id={meeting.id} className="senate-meeting">
    <summary>
      <b>{meeting.title}</b>
      <span>{longDate(meeting.meetingDate)} · {meeting.academicYear}</span>
      <span>{records.map(record => record.type).join(" · ")}</span>
    </summary>
    <div className="senate-meeting-body">
      <p>{meeting.documented ? "Meeting held" : "Announced · Meeting unconfirmed"}{venue && ` · ${venue}`}</p>
      {scheduledTimeIST && <p>Scheduled for {time(scheduledTimeIST)}</p>}
      {actualStartTimeIST && <p>Started at {time(actualStartTimeIST)}</p>}
      {meeting.continuations.map(item => <p key={item.date}>
        {item.status === "announced" ? "Continuation announced" : "Meeting continued"} · {longDate(item.date)} · {time(item.scheduledTimeIST)} · {item.venue}
        {item.agenda && ` · ${item.agenda}`}
      </p>)}
      {meeting.note && <p>{meeting.note}</p>}
      {records.map(record => <RecordDetails key={record.type} record={record} />)}
      {related && records.some(record => record.type === "Agenda") && <div className="senate-record">
        <h4>{related.title}</h4>
        <p>{longDate(related.meetingDate)} · Published {longDate(related.publishedDate)}</p>
        <a href={related.url}>Open House minutes and decisions</a>
      </div>}
    </div>
  </details>;
}

export function SenateRecords({ meetings }: { meetings: readonly SenateMeeting[] }) {
  const years = ["All", ...new Set(meetings.map(meeting => meeting.academicYear))];
  const [year, setYear] = useState("All");
  const [type, setType] = useState("All");
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const shown = meetings.filter(meeting => year === "All" || meeting.academicYear === year)
    .map(meeting => {
      const heading = [meeting.title, longDate(meeting.meetingDate), meeting.meetingDate, meeting.venue].join(" ").toLowerCase();
      const records = meeting.records.filter(record =>
        (type === "All" || type === record.type) &&
        (heading.includes(term) || [record.title, record.status, ...(record.items ?? [])].join(" ").toLowerCase().includes(term)));
      return { meeting, records };
    }).filter(entry => entry.records.length > 0);
  const count = shown.reduce((total, entry) => total + entry.records.length, 0);

  function reset() {
    setYear("All");
    setType("All");
    setQuery("");
  }

  useEffect(() => {
    function showMeeting() {
      const id = window.location.hash.slice(1);
      if (!meetings.some(meeting => meeting.id === id)) return;
      reset();
      requestAnimationFrame(() => {
        const panel = document.getElementById(id);
        if (panel instanceof HTMLDetailsElement) {
          panel.open = true;
          panel.scrollIntoView();
        }
      });
    }
    showMeeting();
    window.addEventListener("hashchange", showMeeting);
    return () => window.removeEventListener("hashchange", showMeeting);
  }, [meetings]);

  return <div>
    <div className="senate-toolbar">
      <div className="senate-search">
        <label className="sr-only" htmlFor="record-search">Search records</label>
        <div className="senate-input"><SearchIcon />
          <input id="record-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search meetings, agendas and records…" />
        </div>
      </div>
      <div className="senate-chips" role="group" aria-label="Record type">{types.map(value =>
        <button key={value} type="button" aria-pressed={type === value} onClick={() => setType(value)}>{value}</button>)}</div>
      <div className="senate-chips" role="group" aria-label="Academic year">{years.map(value =>
        <button key={value} type="button" aria-pressed={year === value} onClick={() => setYear(value)}>{value}</button>)}</div>
      <p className="senate-count" role="status">{count} {count === 1 ? "record" : "records"} · {shown.length} {shown.length === 1 ? "meeting" : "meetings"}</p>
    </div>
    {shown.map(entry => <MeetingDetails key={entry.meeting.id} {...entry} />)}
    {shown.length === 0 && <div className="senate-empty"><h3>No records found</h3><button type="button" onClick={reset}>Clear filters</button></div>}
  </div>;
}
