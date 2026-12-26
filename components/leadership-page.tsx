import Link from "next/link";
import { ArchiveTable } from "@/components/archive-table";
import { People } from "@/components/people-cards";
import { CouncilScripts } from "@/components/snt-scripts";
import { OriginalFooter } from "@/components/site-footer";
import { OriginalHeader } from "@/components/site-header";
import { archive } from "@/data";
import { cellHeads, conveners, festivalHeads, generalSecretaries, instituteSecretaries, named, president, presidentsMembers, senateOfficers, toMember, type Holder } from "@/lib/holders";
import { councilBySlug } from "@/lib/bodies";
import { senators, term } from "@/lib/office-holders";
import { personImage } from "@/lib/people";
import type { Member } from "@/lib/snt";

const year = term.replace("-", "–");
const line = (holder: Holder) => holder.unit ? `${holder.post}, ${holder.unit}` : holder.post;
const executives = [president, ...["mnc", "gns", "snt", "anc"].flatMap(generalSecretaries)];
/** The four standing councils of the Senate. */
const standing = ["cosha", "cofa", "ug-sac", "pg-sac"];
const councilConveners = conveners.filter(holder => standing.includes(holder.body ?? ""));

/** A card for a post: the person who holds it, or a placeholder until there is a name in data/<year>/. */
const card = (holder: Holder, post: string, note?: string): Member => holder.name
  ? { ...toMember(holder, personImage(holder.id ?? "", holder.image) ?? undefined), post, note }
  : { name: "To be announced", post, note, open: true };

function Posts({ holders, lead = false, heading = "h4", unit = true }: { holders: readonly Holder[]; lead?: boolean; heading?: "h3" | "h4"; unit?: boolean }) {
  return <People people={holders.map(holder => card(holder, unit ? line(holder) : holder.post))} className={lead ? "sa-people--leads" : ""} heading={heading} slide />;
}

/** Institute Secretaries, council by council. */
const secretaries = ["mnc", "gns", "snt", "anc"].flatMap(slug => instituteSecretaries(slug).map(holder => card(holder, holder.post, councilBySlug(slug)!.name)));

/** The people who lead the Gymkhana this year. All of them are in data/<year>/. */
export function LeadershipPage() {
  return <>
    <div className="original sa ld">
      <OriginalHeader />
      <div id="content" className="page" role="main">
        <div id="hero" className="hero"><div className="hero__content container px-4">
          <h1 className="hero__heading">Leadership <span className="hero__institution">Students&apos; Gymkhana, {year}</span></h1>
        </div></div>

        <nav className="sa-jump" aria-label="On this page"><ul className="container" role="list">
          {[["#executives", "Executives"], ["#institute-secretaries", "Institute Secretaries"], ["#senate", "Senate"], ["#standing-councils", "Standing councils"], ["#presidents-office", "President’s Office"], ["#cells", "Cells"], ["#festivals", "Festivals"]].map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}
        </ul></nav>

        <section className="section section--usfgreen section--dark section--connected-lines-left" id="executives" aria-labelledby="executives-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="executives-title">Gymkhana executives</h2>
            <Posts holders={executives} lead heading="h3" />
            <h3 className="sa-subheading" id="institute-secretaries">Institute Secretaries</h3>
            <People people={secretaries} heading="h4" slide />
          </div>
        </section>

        <section className="section section--white" id="senate" aria-labelledby="senate-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="senate-title">Students’ Senate</h2>
            <h3 className="sa-subheading">Office bearers</h3>
            <Posts holders={senateOfficers} />
            <h3 className="sa-subheading" id="standing-councils">Conveners of the standing councils</h3>
            <Posts holders={councilConveners} />
            <ul className="link-list link-list--inline chevrons-list chevrons-list_teal ld-more" role="list"><li><Link href="/senate#senators">All {senators.length} senators, by batch</Link></li></ul>
          </div>
        </section>

        <section className="section section--sand" id="presidents-office" aria-labelledby="office-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="office-title">President’s Office</h2>
            <div className="ld-block"><Posts holders={presidentsMembers} heading="h3" unit={false} /></div>
            <h2 className="section__heading ld-second" id="cells">Heads of the cells</h2>
            <div className="ld-block"><Posts holders={cellHeads} heading="h3" /></div>
            <ul className="link-list link-list--inline chevrons-list chevrons-list_teal ld-more" role="list"><li><Link href="/cells">What each cell does</Link></li></ul>
          </div>
        </section>

        <section className="section section--usfgreen section--dark section--gradient-left" id="festivals" aria-labelledby="festivals-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="festivals-title">Festivals</h2>
            <div className="ld-block"><Posts holders={festivalHeads} heading="h3" /></div>
          </div>
        </section>

        <section className="section section--white" aria-labelledby="past-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="past-title">Earlier years</h2>
            <p className="ab-lead">Past Presidents, Chairpersons and General Secretaries, year by year.</p>
            <Link className="button ld-button" href="/archive">Open the archive</Link>
          </div>
        </section>
      </div>
      <OriginalFooter />
    </div>
    <CouncilScripts />
  </>;
}

const years = [
  { year, label: `Current year (${year})`, from: "the Students’ Senate", people: named([president, ...senateOfficers.slice(0, 1), ...["mnc", "gns", "snt", "anc"].flatMap(generalSecretaries)]).map(holder => ({ post: line(holder), name: holder.name })) },
  ...archive.years.map(({ year, from, people, ...rest }) => ({ year, label: year, from, people, note: "note" in rest ? rest.note as string : undefined })),
];

/** Presidents, Chairpersons and General Secretaries of every year on record. The current year comes from data/<year>/, the rest from data/archive.json. */
export function LeadershipArchive() {
  return <>
    <div className="original sa ld ld--archive">
      <OriginalHeader />
      <div id="content" className="page" role="main">
        <div id="hero" className="hero"><div className="hero__content container px-4">
          <h1 className="hero__heading">Office bearers archive <span className="hero__institution">Presidents, Chairpersons and General Secretaries</span></h1>
        </div></div>
        <section className="section section--white" aria-label="Office bearers by year">
          <div className="section__inner container">
            <ArchiveTable years={years} />
            <ul className="link-list link-list--inline chevrons-list chevrons-list_teal ld-more" role="list"><li><Link href="/office-bearers">This year’s leadership</Link></li></ul>
          </div>
        </section>
      </div>
      <OriginalFooter />
    </div>
    <CouncilScripts />
  </>;
}
