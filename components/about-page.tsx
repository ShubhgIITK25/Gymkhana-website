/* eslint-disable @next/next/no-img-element -- these sections are the home page's own, which use plain images */
import Link from "next/link";
import { Bold } from "@/components/rich-text";
import { StructureLines } from "@/components/structure-lines";
import { CouncilScripts } from "@/components/snt-scripts";
import { OriginalFooter } from "@/components/site-footer";
import { OriginalHeader } from "@/components/site-header";
import about from "@/content/governance/about.json";
import { file } from "@/lib/snt";

function StructureLogo({ name }: { name: string }) {
  return <img className="ab-logo" src={file(`/content/images/about/logos/${name}_logo.jpg`)} alt="" loading="lazy" />;
}

function EntityGroup({ title, items }: { title: string; items: typeof about.chart.cells }) {
  return (
    <div className="ab-entity-group" data-node={title}>
      <h4>{title}</h4>
      <div>
        {items.map(item => (
          <Link key={item.title} href={item.href}>
            <StructureLogo name={item.logo} />
            {item.title}
          </Link>
        ))}
      </div>
    </div>
  );
}

function StructureChart() {
  const { councils, academics, cells, festivals } = about.chart;
  return (
    <div className="ab-chart">
      <StructureLines />
      <div className="ab-column ab-councils">
        <div className="ab-council-stack">
          {[...councils, academics].map(item => (
            <Link className="ab-card" data-node={item.title} key={item.title} href={item.href}>
              <StructureLogo name={item.logo} />
              <b>{item.title} Council</b>
            </Link>
          ))}
        </div>
      </div>
      <div className="ab-column ab-hub">
        <div className="ab-hub-stack">
          <Link className="ab-card ab-advisory" data-node="advisory" href="/administration">
            <StructureLogo name="iit.kanpur" />
            <div>
              <b>Institute Advisory Body</b>
            </div>
          </Link>

          <Link className="ab-card ab-general" data-node="general" href="/about">
            <StructureLogo name="gymkhana" />
            <div>
              <b>Students’ Gymkhana</b>
              <span>General Body</span>
            </div>
          </Link>

          <div className="ab-offices">
            <Link className="ab-card" data-node="senate" href="/senate">
              <StructureLogo name="gymkhana" />
              <b>Students’ Senate</b>
            </Link>
            <Link className="ab-card" data-node="presidents-office" href="/presidents-office">
              <StructureLogo name="gymkhana" />
              <b>President’s Office</b>
            </Link>
          </div>
        </div>
      </div>
      <div className="ab-column ab-clusters">
        <div className="ab-cluster-stack">
          <EntityGroup title="Independent Cells" items={cells} />
          <EntityGroup title="Gymkhana Festivals" items={festivals} />
        </div>
      </div>
    </div>
  );
}

/** About the Students' Gymkhana, in the home page's own sections. */
export function AboutGymkhana() {
  return <>
    <div className="original sa ab">
      <OriginalHeader />
      <div id="content" className="page" role="main">
        <section className="section section--white" id="mandate" aria-labelledby="mandate-title">
          <div className="section__inner grid grid-col-12-sm align-ai-center-sm gap-5 gap-7-md container">
            <div className="section__media overview-photo card card__image grid-col-span-6-sm animate animate--slide-in">
              <div className="polaroid-picture">
                <img className="section__media-image" src={file("/content/images/gallery/campus-tree-road.webp")} alt="Tree-lined road on the IIT Kanpur campus" loading="lazy" />
              </div>
            </div>
            <div className="section__text grid-col-span-6-sm">
              <h1 className="section__heading" id="mandate-title">About Us</h1>
              <div className="section__description">
                {about.introduction.map(text => <p key={text}><Bold>{text}</Bold></p>)}
              </div>
              <div className="section__cta">
                <Link className="button ab-team" href="/office-bearers">Our Team</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="preamble" aria-labelledby="preamble-title">
          <div className="ab-editorial container">
            <div className="ab-editorial__heading">
              <h2 id="preamble-title">Preamble</h2>
              <p className="ab-summary">The founding charter of student governance at IIT Kanpur, adopted by the General Body.</p>
              <img className="ab-peacock" src={file("/content/images/about/peacock.png")} width={1563} height={1006} alt="" loading="lazy" />
              <a className="ab-editorial__pdf" href={file("/documents/gymkhana-constitution-2024.pdf")} target="_blank" rel="noopener">
                Read the constitution (PDF)
              </a>
            </div>
            <div className="ab-editorial__body">
              <blockquote className="ab-preamble">
                <p>{about.preamble.opening}</p>
                <ol role="list">
                  {about.preamble.purposes.map((purpose, index) => (
                    <li key={purpose}>
                      <span aria-hidden="true">{["I.", "II.", "III."][index]}</span>
                      <div><Bold>{purpose}</Bold></div>
                    </li>
                  ))}
                </ol>
                <p><Bold>{about.preamble.closing}</Bold></p>
              </blockquote>
            </div>
          </div>
        </section>

        <section id="structure" aria-labelledby="structure-title">
          <h2 id="structure-title">Gymkhana Structure</h2>
          <StructureChart />
        </section>

        <section className="section section--usfgreen section--dark section--gradient-left" id="representation" aria-labelledby="representation-title">
          <div className="section__inner container">
            <h2 className="section__heading" id="representation-title">Where we represent you</h2>
            <ul className="ab-voices" role="list">{about.represents.map(item => <li key={item.area} className="initiatives__card animate animate--stagger animate--slide-in">
              <div className="initiatives__image"><img className="initiatives__photo" src={file(item.image)} alt={item.alt} style={{ objectPosition: item.focus }} loading="lazy" /></div>
              <div className="initiatives__content">
                <span className="initiatives__owner">{item.who}</span>
                <h3 className="initiatives__title">{item.area}</h3>
                <p>{item.text}</p>
                <div className="events-panel__footer">
                  <Link href={item.href}>{item.link}</Link>
                </div>
              </div>
            </li>)}</ul>
          </div>
        </section>
      </div>
      <OriginalFooter />
    </div>
    <CouncilScripts />
  </>;
}
