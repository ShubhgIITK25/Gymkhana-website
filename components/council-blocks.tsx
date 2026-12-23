import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import councils from "@/content/councils/content.json";
import { clubFor, clubsOf } from "@/lib/bodies";
import { themeFor } from "@/lib/council-themes";

/** Three real groups shown on each council block (club slugs). Names come from bodies/content.json. */
export const councilExamples: Record<string, string[]> = {
  snt: ["robotics-club", "pclub", "astronomy-club"],
  mnc: ["music-club", "dramatics-club", "photography-club"],
  gns: ["football", "chess-club", "cricket"],
  anc: ["ug-academics-wing", "research-wing", "career-development-wing"],
};

/**
 * The council blocks: a photograph under the council's colour, what the council has, and a link.
 * A block widens on hover; its content keeps a fixed width (the narrowest a block gets) so nothing re-wraps.
 * `only` limits the blocks to some council slugs and `compact` drops the count and example groups (both used for "Other councils").
 */
export function CouncilBlocks({ only, compact = false, counts = true }: { only?: string[]; compact?: boolean; counts?: boolean }) {
  const list = councils.filter(council => !only || only.includes(council.href.replace("/", "")));
  return <ul className={`cb-list${compact ? " cb-compact" : ""}`} style={{ "--n": list.length } as React.CSSProperties}>{list.map(council => {
    const slug = council.href.replace("/", "");
    const photo = themeFor(slug)?.hero;
    const names = (councilExamples[slug] ?? []).map(id => clubFor(slug, id)?.name).filter(Boolean);
    return <li key={council.id} className="cb-item" style={{ "--tone": council.tone } as React.CSSProperties}>
      {photo && <Image className="cb-photo" src={photo.src} alt="" fill sizes="(max-width: 900px) 100vw, 40vw" />}
      <Link href={council.href}>
        {counts && <span className="cb-count"><b>{clubsOf(slug).length}</b> clubs, societies, teams and wings</span>}
        <b className="cb-title">{council.title}</b>
        <span className="cb-desc">{council.description}</span>
        <span className="cb-eg"><small>Includes</small>{names.map(name => <i key={name}>{name}</i>)}</span>
        <em>Explore council<span className="sr-only"> {council.title}</span><ArrowIcon /></em>
      </Link>
    </li>;
  })}</ul>;
}
