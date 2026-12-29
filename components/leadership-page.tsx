import Image from "next/image";
import { ArchiveTable, type ArchiveYear } from "@/components/archive-table";
import { OfficerProfile } from "@/components/officer-profile";
import { CouncilScripts } from "@/components/snt-scripts";
import { OriginalFooter } from "@/components/site-footer";
import { OriginalHeader } from "@/components/site-header";
import { archive } from "@/data";
import { cellHeads, conveners, festivalHeads, generalSecretaries, instituteSecretaries, president, presidentsMembers, senateOfficers, type Holder } from "@/lib/holders";
import { cells, councilBySlug } from "@/lib/bodies";

const line = (holder: Holder) => holder.unit ? `${holder.post}, ${holder.unit}` : holder.post;

/** A council's General Secretary, then the Institute Secretaries. Academics & Career has a row for UG and one for PG. */
const council = (slug: string) => {
  const people = [...generalSecretaries(slug), ...instituteSecretaries(slug)];
  const rows = slug === "anc"
    ? (["UG", "PG"] as const).map(level => ({
        label: level === "UG" ? "Undergraduate" : "Postgraduate",
        people: people.filter(holder => holder.post.includes(`(${level})`)).map(holder => ({ ...holder, post: holder.post.replace(` (${level})`, "") })),
      }))
    : [{ label: "", people }];
  return { slug, name: councilBySlug(slug)!.name, rows };
};
const councils = ["mnc", "gns", "snt", "anc"].map(council);

/** The Acting President of May to July is on the President's Office page only. */
const officeMembers = presidentsMembers.filter(holder => holder.id !== "po-acting-president");
const festivals = ["Antaragni", "Udghosh", "Techkriti"].map(name => ({ name, heads: festivalHeads.filter(holder => holder.unit === name) }));

/** The President and the Senate's Chairperson lead the page. */
const chairperson = senateOfficers.find(holder => holder.id === "senate-chairperson")!;
const apex = [president, chairperson];

/** The Senate in rows of four: the other office bearers with the CoSHA Convener, then the other conveners. */
const cosha = conveners.filter(holder => holder.id === "cosha-convener");
const senateRows = [[...senateOfficers.filter(holder => holder !== chairperson), ...cosha.map(holder => ({ ...holder, post: line(holder) }))], conveners.filter(holder => !cosha.includes(holder)).map(holder => ({ ...holder, post: line(holder) }))];

/** The About page's logos, in public/content/images/about/logos/<file>_logo.jpg. */
const logos: Record<string, string> = {
  mnc: "mnciitk", gns: "gnsiitk", snt: "sntiitk", anc: "anciitk",
  cwc: "cwc.iitk", ecell: "ecelliitk", "vox-populi": "voxpopuli.iitk", outreach: "outreach.cell.iitk", ppo: "ppoc_iitk", "election-commission": "ec_iitk",
  antaragni: "antaragni.iitkanpur", udghosh: "udghosh_iitk", techkriti: "techkriti.iitk",
};

/** The name of a council, cell or festival with its logo, which is decorative because the name is beside it. */
function GroupHead({ name, slug }: { name: string; slug: string }) {
  return <div className="ld-group__head">{logos[slug] && <Image src={`/content/images/about/logos/${logos[slug]}_logo.jpg`} alt="" width={56} height={56} sizes="56px" />}<h3>{name}</h3></div>;
}

/** One row of cards. */
function Row({ people, heading = "h4", className = "" }: { people: readonly Holder[]; heading?: "h3" | "h4"; className?: string }) {
  return <div className={`ld-row ${className}`.trim()}>
    {people.map((holder, index) => <OfficerProfile key={holder.id ?? `${holder.post}-${index}`} officer={holder} heading={heading} />)}
  </div>;
}

/** The archive: past Presidents, Chairpersons and General Secretaries from data/archive.json, newest year first. This year is not in it. */
const archiveYears: ArchiveYear[] = archive.years.map(({ year, people }) => ({ year, people: people.map(({ post, name }) => ({ post, name })) }));

/** The people who lead the Gymkhana this year. All of them are in data/<year>/. */
export function LeadershipPage() {
  return <>
    <div className="original sa ld">
      <OriginalHeader />
      <div id="content" className="page" role="main">
        <div id="hero" className="hero"><div className="hero__content container px-4">
          <h1 className="hero__heading">Leadership</h1>
          <p className="ld-intro">Elected office bearers, standing council conveners, cell coordinators, and festival leads serving the Students’ Gymkhana, IIT Kanpur, for the <span>2026–2027 term.</span></p>
        </div></div>
        <div className="ld-border" aria-hidden="true" />

        <section className="section ld-ivory" id="president" aria-labelledby="president-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="president-title">President &amp; Chairperson</h2>
            <div className="ld-apex">
              {apex.map(holder => <OfficerProfile key={holder.id} officer={holder} post={line(holder)} />)}
            </div>
          </div>
        </section>

        <section className="section section--white" id="executives" aria-labelledby="councils-title">
          <div className="section__inner container" id="institute-secretaries">
            <h2 className="section__heading" id="councils-title">Councils</h2>
            {councils.map(({ slug, name, rows }) => <div className="ld-council" id={slug} key={slug}>
              <GroupHead name={name} slug={slug} />
              {rows.map(({ label, people }) => <div className="ld-council__row" key={label}>
                {label && <p className="ld-label">{label}</p>}
                <Row people={people} />
              </div>)}
            </div>)}
          </div>
        </section>

        <section className="section ld-ivory" id="senate" aria-labelledby="senate-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="senate-title">Students’ Senate</h2>
            {senateRows.map((people, index) => <Row people={people} heading="h3" key={index} />)}
          </div>
        </section>

        <section className="section section--white" id="presidents-office" aria-labelledby="office-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="office-title">President’s Office</h2>
            <Row people={officeMembers} heading="h3" />
          </div>
        </section>

        <section className="section ld-ivory" id="cells" aria-labelledby="cells-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="cells-title">Cells</h2>
            <div className="ld-groups">
              {cells.map(({ slug, name }) => <div className="ld-group" key={slug}>
                <GroupHead name={name} slug={slug} />
                <Row people={cellHeads.filter(holder => holder.unit === name)} className="ld-row--two" />
              </div>)}
            </div>
          </div>
        </section>

        <section className="section section--white" id="festivals" aria-labelledby="festivals-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="festivals-title">Festivals</h2>
            {festivals.map(({ name, heads }) => <div className="ld-council" key={name}>
              <GroupHead name={name} slug={name.toLowerCase()} />
              <Row people={heads} />
            </div>)}
          </div>
        </section>

        <section className="section ld-ivory" id="archive" aria-labelledby="archive-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="archive-title">Office bearers archive</h2>
            <ArchiveTable years={archiveYears} />
          </div>
        </section>
      </div>
      <OriginalFooter />
    </div>
    <CouncilScripts />
  </>;
}
