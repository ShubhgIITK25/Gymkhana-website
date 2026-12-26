"use client";

import { useState } from "react";
import Link from "next/link";
import wardens from "@/content/services/council-of-wardens.json";
import hec from "@/content/halls/hec.json";

export function CoshaHalls() {
  const [query, setQuery] = useState("");
  const halls = wardens.sections.filter(section => section.table && section.heading.toLowerCase().includes(query.trim().toLowerCase()));
  return <div>
    <div className="campus-search"><label htmlFor="cosha-hall-search">Search halls</label><input id="cosha-hall-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="e.g. Hall 1 or SBRA" /></div>
    <p className="campus-result-count" aria-live="polite">{halls.length} {halls.length === 1 ? "result" : "results"}</p>
    <div className="cosha-halls">{halls.map(hall => {
      const warden = hall.table?.rows.find(row => row[0].includes("in charge"));
      const president = (hec.halls as Record<string, { name: string; role: string }[]>)[hall.id]?.find(person => person.role.toLowerCase().startsWith("president"));
      return <details key={hall.id} className="cosha-hall"><summary>{hall.heading}</summary><div>
        
        {president && <p><strong>Hall President:</strong> {president.name}</p>}
        {warden && <p><strong>Warden-in-Charge:</strong> {warden[0].replace(", in charge", "")}<br /><a href={`mailto:${warden[3]}`}>{warden[3]}</a> · <a href={`tel:${warden[2].replace(/[^\d+]/g, "")}`}>{warden[2]}</a></p>}
        {hall.lead?.phones?.length ? <p><strong>Hall office:</strong> {hall.lead.phones.map((phone, index) => <span key={phone}>{index > 0 && ", "}<a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a></span>)}</p> : <p>Hall office contact is not available on this site.</p>}
        <Link href={`/cosha/halls/${hall.id}`}>View hall page →</Link>
      </div></details>;
    })}</div>
    {halls.length === 0 && <p>No halls match your search. Try a hall number or name.</p>}
    <p className="bodies-source">Warden and office details are from the Dean of Student Affairs list dated 13 October 2026; check with your hall office for changes.</p>
  </div>;
}
