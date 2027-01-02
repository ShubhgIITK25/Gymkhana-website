import Image from "next/image";
import { OfficerProfile } from "@/components/officer-profile";
import { PortraitGrid } from "@/components/person-card";
import { Bold } from "@/components/rich-text";
import { SlideInScripts } from "@/components/home-scripts";
import { InitiativeScripts } from "@/components/snt-scripts";
import { InitiativeStrip } from "@/components/initiatives-page";
import { SenateNavigation } from "@/components/senate-navigation";
import { SenatorList } from "@/components/senator-list";
import { About, Committees, ExternalArrow, GoverningDocuments, Sessions, SenateOfficers } from "@/components/senate-sections";
import { BodiesShell } from "@/components/bodies-shell";
import { CampusSectionTitle } from "@/components/campus-shell";
import gov from "@/content/governance/content.json";
import presidentOffice from "@/content/governance/presidents-office.json";
import { presidentsMembers } from "@/lib/holders";
import { batches, senators } from "@/lib/office-holders";

export function SenatePage() {
  return <BodiesShell title="Students’ Senate" description="" hideBanner>
    <div className="senate-bands">
      <About />
      <SenateNavigation />
      <SenateOfficers />
      <section className="senate-band" id="senators">
        <h2>Elected Senators</h2>
        <SenatorList batches={batches} senators={senators} />
      </section>
      <Committees />
      <Sessions />
      <GoverningDocuments />
    </div>
  </BodiesShell>;
}

export function PresidentsOfficePage() {
  return <BodiesShell title="The President’s Office" description="" hideBanner>
    <div id="office-overview"><div className="senate-bands cosha"><section className="senate-band senate-about">
      <div className="senate-overview">
        <div className="senate-prose">
          <h1>President’s Office</h1>
          {presidentOffice.introduction.text.map(text => <p key={text}><Bold>{text}</Bold></p>)}
        </div>
        <div className="overview-photo animate animate--slide-in">
          <div className="polaroid-picture"><Image src={presidentOffice.introduction.photo.src} alt={presidentOffice.introduction.photo.alt} width={1440} height={810} sizes="(min-width: 1024px) 40vw, 90vw" priority /></div>
        </div>
      </div>
      <SlideInScripts />
    </section></div></div>
    <div className="bodies-more ld" id="office-members"><CampusSectionTitle eyebrow="" title="Office members" />
      <div className="ld-row">{presidentsMembers.map(holder => <OfficerProfile key={holder.id} officer={holder} />)}</div>
    </div>
    <div className="original" id="office-initiatives"><section className="section section--usfgreen section--dark section--gradient-left section--initiatives" aria-labelledby="office-initiatives-title">
      <div className="initiatives__inner">
        <div className="initiatives__header"><h2 className="section__heading" id="office-initiatives-title">Key works and initiatives</h2></div>
        <div className="initiatives__strip">
          <InitiativeStrip ids={presidentOffice.initiatives} />
          <div className="initiatives__controls">
            {([[-1, "left", "M19 12H5m6-6-6 6 6 6"], [1, "right", "M5 12h14m-6-6 6 6-6 6"]] as const).map(([step, side, path]) =>
              <button key={side} className="initiatives__control" type="button" data-initiative-step={step} aria-controls="initiatives-cards" aria-label={`Scroll initiatives ${side}`} aria-disabled={step < 0}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} fill="none" stroke="currentColor" strokeWidth="2" /></svg></button>)}
          </div>
        </div>
      </div>
      <InitiativeScripts />
    </section></div>
    <div className="bodies-more" id="institute-committees"><CampusSectionTitle eyebrow="" title="Student nominees" />
      <div className="nominee-rows">{presidentOffice.committees.map(name => <a key={name} href={presidentOffice.source} target="_blank" rel="noopener"><span>{name}</span><ExternalArrow /></a>)}</div>
    </div>
  </BodiesShell>;
}

export function AdministrationPage() {
  const a = gov.administration;
  return <BodiesShell title="Faculty advisors and administration" description="" hideBanner>
    <div id="administration">
    <h1 className="sr-only">Faculty advisors and administration</h1>
    <CampusSectionTitle eyebrow="" title="Office of Student Affairs" />
    <PortraitGrid people={a.people} />
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Office of Academic Affairs" /><PortraitGrid people={a.doaa.people} /></div>
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Faculty advisors & festival chairpersons" /><PortraitGrid people={a.facultyAdvisors} /></div>
    <div className="bodies-more"><CampusSectionTitle eyebrow="" title="Academic Senate committee chairpersons" /><PortraitGrid people={a.academicSenate.people} /></div>
    </div>
  </BodiesShell>;
}

export function WebTeamPage() {
  return <BodiesShell title="About this website" description="Spot something wrong or out of date? This is how the pages are kept." tabs={[]} crumbs={[{ label: "Home", href: "/" }, { label: "Web team" }]}>
    <div className="bodies-detail">
      <div className="info-lead"><h2>How it works</h2></div>
      <div className="bodies-detail-copy"><p>Councils, clubs, cells, events, contacts and offices live in plain data files, not in the page code.</p><p>Clubs whose council we inferred, numbers that institute pages list differently, and sample text are all labelled on the pages.</p></div>
    </div>
  </BodiesShell>;
}
