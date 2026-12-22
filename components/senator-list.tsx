"use client";

import { useState } from "react";
import type { Batch, Senator } from "@/lib/office-holders";

/** Senators by batch. The tabs are the batch years in people.json; each group keeps its full name from the minutes. */
export function SenatorList({ batches, senators }: { batches: readonly Batch[]; senators: readonly Senator[] }) {
  const tabs = ["All", ...Array.from(new Set(batches.map(batch => batch.filter)))];
  const [tab, setTab] = useState("All");
  const countFor = (value: string) => senators.filter(senator => value === "All" || batches.find(batch => batch.id === senator.batch)?.filter === value).length;
  const shown = batches.filter(batch => tab === "All" || batch.filter === tab);
  return <div className="senators">
    <div className="campus-filters" role="group" aria-label="Show senators by batch">{tabs.map(value =>
      <button key={value} type="button" aria-pressed={tab === value} onClick={() => setTab(value)}>{value}<small>{countFor(value)}</small></button>)}</div>
    <p className="campus-result-count" role="status">{countFor(tab)} {countFor(tab) === 1 ? "senator" : "senators"}</p>
    <div className="senator-groups">{shown.map(batch => {
      const members = senators.filter(senator => senator.batch === batch.id);
      return <section key={batch.id} className="senator-group" aria-labelledby={`sg-${batch.id}`}>
        <h3 id={`sg-${batch.id}`}>{batch.full}<small>{members.length}</small></h3>
        <ul>{members.map(senator => <li key={senator.id}>{senator.name}</li>)}</ul>
      </section>;
    })}</div>
  </div>;
}
