import Image from "next/image";
import Link from "next/link";
import { BodiesShell } from "@/components/bodies-shell";
import { HallBoard, HallMatters, HallPresidents } from "@/components/cosha-halls";
import { Tiger } from "@/components/cosha-tiger";
import { SlideInScripts } from "@/components/home-scripts";
import { Bold } from "@/components/rich-text";
import { SenateNavigation } from "@/components/senate-navigation";
import { ExternalArrow, PdfIcon } from "@/components/senate-sections";
import { committeeTerm, cosha, coshaDocuments, hallPlates, invitees, officeSeats } from "@/lib/cosha";
import { seatAt } from "@/lib/seats";
import { serviceContact } from "@/lib/services";

const sections: [string, string][] = [["halls", "Your hall"], ["raise", "Raise a problem"], ["council", "The council"], ["meetings", "Meetings"], ["papers", "Documents"]];
const chairperson = serviceContact("anti-ragging", "President, Students’ Gymkhana").emails![0];
const duties: Record<string, string | undefined> = cosha.duties;
const votingHalls = hallPlates.filter(hall => hall.id !== "single-bedroom-apartments-sbra");

function Sitter() {
  return <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4.25" /><path d="M3.5 21c0-5 3.6-7.5 8.5-7.5s8.5 2.5 8.5 7.5z" /></svg>;
}

export function CoshaPage() {
  return <BodiesShell title="CoSHA" description="" hideBanner>
    <div className="senate-bands cosha">
      <section className="senate-band senate-about" id="about">
        <div className="senate-overview">
          <div className="senate-prose">
            <h1>CoSHA <span>{cosha.name}</span></h1>
            {cosha.introduction.map(text => <p key={text}><Bold>{text}</Bold></p>)}
          </div>
          <div className="cosha-photos">{cosha.photos.map((photo, index) => <figure className="overview-photo animate animate--slide-in" key={photo.src}>
            <div className="polaroid-picture"><Image src={photo.src} alt={photo.alt} fill sizes={index ? "(min-width: 1024px) 18vw, 45vw" : "(min-width: 1024px) 36vw, 90vw"} style={{ objectPosition: photo.focus }} priority={index === 0} /></div>
            <figcaption>{photo.caption}</figcaption>
          </figure>)}</div>
        </div>
        <SlideInScripts />
      </section>

      <SenateNavigation sections={sections} />

      <section className="senate-band" id="halls">
        <h2>Find your hall</h2>
        <p className="cosha-lead">Pick your hall to see who runs it and how to reach them.</p>
        <HallBoard halls={hallPlates} />
        <p className="cosha-source">From a campus phone, dial only the last four digits. If 0512-259 does not connect, try 0512-679. Wardens are from the Dean of Student Affairs list of 13 October 2026, and committees are for {committeeTerm}. All wardens are on the <Link href="/services/council-of-wardens">Council of Wardens page</Link>.</p>
      </section>

      <section className="senate-band cosha-raise" id="raise">
        <h2>If something is wrong in your hall</h2>
        <p className="cosha-lead">Start with the first step. Go on to the next only if it is not settled.</p>
        <ol className="raise-steps">{cosha.route.map(step => <li key={step.title}>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
          {step.due ? <p className="raise-due"><b>{step.due.time}</b> {step.due.text}</p> : <p className="raise-due"><a href="#council">See who sits on CoSHA</a></p>}
        </li>)}</ol>
        <div className="raise-first">
          <h3>Who to go to first</h3>
          <HallMatters halls={hallPlates} matters={cosha.matters} />
        </div>
        <p className="cosha-source">This is the route in the Model Constitution for Halls. Your hall’s own constitution may differ. For room allotment, charges and refunds, go to the <Link href="/services/student-affairs">DoSA desks</Link>. For harassment, ragging or discrimination, go <Link href="/grievances">straight to the right office</Link>.</p>
      </section>

      <section className="senate-band" id="council">
        <h2>Who sits on the council</h2>
        <p className="cosha-lead">CoSHA is a standing council of the <Link href="/senate">Students’ Senate</Link>. The President of every hall has a seat. The dashed seats are for people who come by invitation.</p>
        <div className="council-room">
          <ul className="council-table" aria-label="At the head table">{officeSeats.map(seat => <li key={seat.post}>
            <h3>{seat.name}</h3>
            <p className="council-role">{seat.role}</p>
            <p>{seat.post}</p>
            {duties[seat.role] && <p>{duties[seat.role]}</p>}
            {seat.role === "Chairperson" && <a href={`mailto:${chairperson}`}>{chairperson}</a>}
          </li>)}</ul>
          <div className="council-floor">
            <h3 className="council-halls">The President of every hall</h3>
            <HallPresidents halls={votingHalls} />
            <ul className="council-others" aria-label="Also at the table">
              <li {...seatAt(0, 3)}><span className="council-chairs" aria-hidden="true"><Sitter /><Sitter /></span><b>Two senators</b><small>Elected by the Students’ Senate</small></li>
              {invitees.map(({ seat }, index) => <li key={seat} {...seatAt(index + 1, 3)}><span className="council-chairs" data-invited="" aria-hidden="true"><Sitter /></span><b>{seat}</b><small>By invitation</small></li>)}
            </ul>
            <div className="council-hub" aria-hidden="true"><Image src="/content/images/about/logos/gymkhana_logo.jpg" alt="" width={72} height={72} /><b>CoSHA</b></div>
          </div>
        </div>
        {invitees.filter(({ note }) => note).map(({ seat, note }) => <p className="cosha-source" key={seat}>A Gymkhana Representative is a {note![0].toLowerCase() + note!.slice(1)}.</p>)}
      </section>

      <section className="senate-band" id="meetings">
        <div className="meetings-heading">
          <h2>Its meetings are open to you</h2>
          <p>Five things the CoSHA Manual gives every student.</p>
          <Tiger className="meetings-animal" />
          <a className="campus-button" href={coshaDocuments[0].href} target="_blank" rel="noopener">Read the CoSHA Manual (PDF)</a>
        </div>
        <dl>{cosha.meetings.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl>
      </section>

      <section className="senate-band" id="papers">
        <h2>Documents</h2>
        <ul className="paper-list">{coshaDocuments.map(item => <li key={item.href}><a href={item.href} target="_blank" rel="noopener">
          <PdfIcon /><b>{item.label}</b><span>{item.text}</span><em>Open PDF <ExternalArrow /></em>
        </a></li>)}</ul>
        <p className="cosha-source">CoSHA’s minutes are not on this site yet. Every document of the Gymkhana is on the <Link href="/senate#documents">Senate page</Link>.</p>
      </section>
    </div>
  </BodiesShell>;
}
