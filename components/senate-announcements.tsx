import { DownloadIcon } from "@/components/icons";
import { shortDate, type Announcement } from "@/lib/senate";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const shownItems = 3;

/** The three newest notices. */
export function SenateAnnouncements({ items }: { items: Announcement[] }) {
  return <aside className="session-rail" id="announcements" aria-labelledby="announcements-heading">
    <h3 className="session-label" id="announcements-heading">Announcements</h3>
    <div className="notice-list">
      {items.slice(0, shownItems).map(item => <article key={`${item.date}-${item.title}`} className="notice">
        <p><time dateTime={item.date}>{shortDate(item.date)}</time></p>
        <h4>{item.title}</h4>
        <p>{item.summary}</p>
        {item.agenda && <a href={item.agenda} target="_blank" rel="noopener" aria-label={`View agenda: ${item.title}`}>
          View agenda
          {/* The arrow of the footer links. */}
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" /></svg>
        </a>}
        {item.file && <a href={`${base}${item.file}`} download>Agenda <DownloadIcon /></a>}
      </article>)}
    </div>
  </aside>;
}
