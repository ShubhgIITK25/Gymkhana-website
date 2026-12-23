import Link from "next/link";
import { BodiesShell } from "@/components/bodies-shell";
import appendices from "@/content/governance/appendices.json";

const tabs = [{ label: "Constitution", href: "/constitution" }, { label: "Appendix I", href: "/constitution/appendix-1" }, { label: "Appendix II", href: "/constitution/appendix-2" }] as const;
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const slug = (value: string) => `s-${value.replace(/\./g, "-")}`;

function Frame({ number, title, description, source, contents, children }: {
  number: 1 | 2; title: string; description: string; source: string; contents: readonly { id: string; label: string }[]; children: React.ReactNode;
}) {
  return <BodiesShell title={title} description={description} tabs={tabs} current={`/constitution/appendix-${number}`}>
    <div className="rules-layout">
      <div className="rules-contents" role="navigation" aria-label="On this page">
        <a className="campus-button" href={`${base}/documents/appendix-${number}.pdf`} download>Download PDF</a>
        <ul>{contents.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ul>
      </div>
      <article className="rules-text">
        {children}
        <p className="rules-source">Text copied as published on the <a href={source} rel="noopener noreferrer">old Gymkhana website</a>, including its spelling. Only the layout has changed. <Link href="/constitution">All documents</Link></p>
      </article>
    </div>
  </BodiesShell>;
}

export function AppendixOnePage() {
  const { chapters } = appendices.appendixI;
  return <Frame number={1} title="Appendix I: Senate rules" description="Rules and Procedures of the Students’ Senate." source="https://www.iitk.ac.in/gymkhana/constitution%20APPENDIX1.html"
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
  return <Frame number={2} title="Appendix II: Financial rules" description="Rules and Procedures regarding the financial affairs of the Gymkhana." source="https://www.iitk.ac.in/gymkhana/constitution%20APPENDIX2.html"
    contents={[[1, 4, "Finance Committee"], [5, 8, "Money received"], [9, 14, "Budgets and accounts"], [15, 22, "Travel, commission and cash"], [23, 30, "Refreshments and meals"], [31, 41, "Records, objections and action"]].map(([from, to, label]) => ({ id: `rule-${from}`, label: `${from}–${to}: ${label}` }))}>
    <p>{intro}</p>
    <ol className="rules-list">{rules.map(rule => <li key={rule.number} id={`rule-${rule.number}`}>
      <span>{rule.number}.</span>
      <div>{rule.text && <p>{rule.text}</p>}{rule.items.map((item, index) => <p key={index} className="rules-clause" data-level={item.marker ? 1 : 0}>{item.marker && <span>{item.marker}</span>}{item.text}</p>)}</div>
    </li>)}</ol>
  </Frame>;
}
