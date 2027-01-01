"use client";

import { useState } from "react";

/** A table of names. It opens with the first ten rows. */
export function Register({ columns, rows }: { columns: string[]; rows: string[][] }) {
  const [all, setAll] = useState(false);
  const shown = all ? rows : rows.slice(0, 10);
  return <div>
    <div className="hf-table-wrap"><table className="hf-table">
      <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>
        {shown.map(([first, ...rest]) => <tr key={`${first}-${rest[0]}`}><th scope="row">{first}</th>{rest.map((cell, index) => <td key={columns[index + 1]} data-label={columns[index + 1]}>{cell}</td>)}</tr>)}
      </tbody>
    </table></div>
    {rows.length > 10 && <button className="button hf-more" type="button" aria-expanded={all} onClick={() => setAll(!all)}>{all ? "Show fewer" : "Show more"}</button>}
  </div>;
}
