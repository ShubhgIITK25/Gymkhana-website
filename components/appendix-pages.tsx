import Link from "next/link";
import { Fragment } from "react";
import { BodiesShell } from "@/components/bodies-shell";
import appendices from "@/content/governance/appendices.json";
import fullText from "@/content/governance/documents/constitution.json";
import statutes from "@/content/governance/documents/statutes.json";
import ordinances from "@/content/governance/documents/ordinances.json";
import manual from "@/content/governance/documents/senate-manual.json";

const tabs = [
  { label: "All rulebooks", href: "/constitution" }, { label: "Constitution", href: "/constitution/full-text" },
  { label: "Appendix I", href: "/constitution/appendix-1" }, { label: "Appendix II", href: "/constitution/appendix-2" },
  { label: "Statutes", href: "/constitution/statutes" }, { label: "Ordinances", href: "/constitution/ordinances" },
  { label: "Senate Manual", href: "/constitution/senate-manual" },
] as const;
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const slug = (value: string) => `s-${value.replace(/\./g, "-")}`;

function Frame({ page, pdf, title, description, note, contents, children }: {
  page: string; pdf: string; title: string; description: string; note: React.ReactNode; contents: readonly { id: string; label: string }[]; children: React.ReactNode;
}) {
  return <BodiesShell title={title} description={description} tabs={tabs} current={`/constitution/${page}`}>
    <div className="rules-layout">
      <div className="rules-contents" role="navigation" aria-label="On this page">
        <a className="campus-button" href={`${base}/documents/${pdf}.pdf`} download>Download PDF</a>
        <ul>{contents.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ul>
      </div>
      <article className="rules-text">
        {children}
        <p className="rules-source">{note} <Link href="/constitution">All rulebooks</Link></p>
      </article>
    </div>
  </BodiesShell>;
}

/** The note under each appendix, which was copied from the old Gymkhana website. */
const oldSite = <>Text copied as published on the old Gymkhana website, including its spelling. Only the layout has changed.</>;

export function AppendixOnePage() {
  const { chapters } = appendices.appendixI;
  return <Frame page="appendix-1" pdf="appendix-1" title="Appendix I: Senate rules" description="Rules and Procedures of the Students’ Senate." note={oldSite}
    contents={chapters.map(chapter => ({ id: slug(chapter.number), label: `${chapter.number}: ${chapter.title}` }))}>
    {chapters.map(chapter => <div key={chapter.number} id={slug(chapter.number)} className="rules-anchor">
      <h2><small>{chapter.number}</small>{chapter.title}</h2>
      {chapter.sections.map(section => <div key={section.number} id={slug(section.number)} className="rules-anchor">
        <h3>{section.number} {section.title.replace(/\s*:$/, "")}</h3>
        {section.clauses.map((clause, index) => <p key={index} className="rules-clause" data-level={clause.level}>{clause.marker && <span>{clause.marker}</span>}{clause.text}</p>)}
      </div>)}
    </div>)}
  </Frame>;
}

export function AppendixTwoPage() {
  const { intro, rules } = appendices.appendixII;
  return <Frame page="appendix-2" pdf="appendix-2" title="Appendix II: Financial rules" description="Rules and Procedures regarding the financial affairs of the Gymkhana." note={oldSite}
    contents={[[1, 4, "Finance Committee"], [5, 8, "Money received"], [9, 14, "Budgets and accounts"], [15, 22, "Travel, commission and cash"], [23, 30, "Refreshments and meals"], [31, 41, "Records, objections and action"]].map(([from, to, label]) => ({ id: `rule-${from}`, label: `${from}–${to}: ${label}` }))}>
    <p>{intro}</p>
    <ol className="rules-list">{rules.map(rule => <li key={rule.number} id={`rule-${rule.number}`}>
      <span>{rule.number}.</span>
      <div>{rule.text && <p>{rule.text}</p>}{rule.items.map((item, index) => <p key={index} className="rules-clause" data-level={item.marker ? 1 : 0}>{item.marker && <span>{item.marker}</span>}{item.text}</p>)}</div>
    </li>)}</ol>
  </Frame>;
}

/** One block of a document converted from its PDF: a heading, a clause, or a table or form kept in columns. */
type Block = { t: string; x: string; m?: string; l?: number; n?: string[]; b?: string[] };
type Section = { id: string; label: string; blocks: Block[] };

/** A table that the PDF lines up with spaces. Each piece of text starts at the column it has there, so the site's own font can be used. */
function Aligned({ text }: { text: string }) {
  return <div className="doc-pre" tabIndex={0}>{text.split("\n").map((line, row) => <p key={row} style={{ minInlineSize: `${line.trimEnd().length * .6}em` }}>
    {[...line.matchAll(/\S+(?: \S+)*/g)].map(piece => <span key={piece.index} style={{ insetInlineStart: `${piece.index * .6}em` }}>{piece[0]}{" "}</span>)}
  </p>)}</div>;
}

/** Puts the parts that are bold in the source (the constitution marks amendments this way) back in bold. */
function withBold(text: string, parts: string[] = []) {
  const out: React.ReactNode[] = [];
  let from = 0;
  parts.forEach((part, index) => {
    const at = text.indexOf(part, from);
    if (at < 0) return;
    out.push(text.slice(from, at), <strong key={index}>{part}</strong>);
    from = at + part.length;
  });
  out.push(text.slice(from));
  return out;
}

function DocumentPage({ page, pdf, title, description, about, sections }: {
  page: string; pdf: string; title: string; description: string; about: string; sections: Section[];
}) {
  return <Frame page={page} pdf={pdf} title={title} description={description} contents={sections}
    note={<>Text converted from the PDF published by IIT Kanpur, which you can download on this page. {about} The layout has changed, so check the PDF where exact wording or a table matters.</>}>
    {sections.map(section => <div key={section.id} id={section.id} className="rules-anchor">
      {section.blocks.map((block, index) => <Fragment key={index}>
        {block.n?.map((note, n) => <p key={n} className="doc-note">{note}</p>)}
        {block.t === "h" ? (index === 0 ? <h2>{block.x}</h2> : <h3>{block.x}</h3>)
          : block.t === "pre" ? <Aligned text={block.x} />
            : <p className="doc-clause" data-level={block.l ?? 0} data-marker={block.m ? "" : undefined}>{block.m && <span>{block.m} </span>}{withBold(block.x, block.b)}</p>}
      </Fragment>)}
    </div>)}
  </Frame>;
}

export function FullTextPage() {
  return <DocumentPage page="full-text" pdf="constitution" title="Constitution" description="The Constitution of the Students’ Gymkhana, IIT Kanpur."
    about="This copy dates from 2003; amendments made by the Students’ Senate in 2001–02 and 2002–03 are in bold. Its appendices have their own pages." sections={fullText.sections} />;
}

export function StatutesPage() {
  return <DocumentPage page="statutes" pdf="statutes" title="Statutes" description="The Statutes of the Indian Institute of Technology Kanpur, with their schedules."
    about="Amendment notes from the margin are shown in small print beside their clauses." sections={statutes.sections} />;
}

export function OrdinancesPage() {
  return <DocumentPage page="ordinances" pdf="ordinances" title="Ordinances" description="The Institute’s ordinances on academic programmes, students and halls of residence."
    about="Amendment notes from the margin are shown in small print beside their clauses." sections={ordinances.sections} />;
}

export function SenateManualPage() {
  return <DocumentPage page="senate-manual" pdf="senate-manual" title="Senate Manual (Institute Senate)" description="Bye-laws and ordinances of the Institute’s academic Senate. This is not the Students’ Senate."
    about="This copy is marked “as on September 2026”." sections={manual.sections} />;
}
