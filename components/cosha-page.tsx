import Image from "next/image";
import { Avatar } from "@/components/avatar";
import { BodiesShell } from "@/components/bodies-shell";
import { HallCarousel } from "@/components/cosha-halls";
import { SlideInScripts } from "@/components/home-scripts";
import { MailIcon, PhoneLineIcon } from "@/components/icons";
import { MinutesYears } from "@/components/minutes-years";
import { Bold, telHref } from "@/components/rich-text";
import { ExternalArrow, PdfIcon } from "@/components/senate-sections";
import { cosha, coshaDocuments, hallPlates, meetingsByTerm } from "@/lib/cosha";
import { officerById, term } from "@/lib/office-holders";
import { longDate } from "@/lib/senate";

export function CoshaPage() {
  const convener = officerById("cosha-convener")!;
  return <BodiesShell title="CoSHA" description="" hideBanner>
    <div className="senate-bands cosha">
      <section className="senate-band senate-about" id="about">
        <div className="senate-overview">
          <div className="senate-prose">
            <h1>CoSHA <span>{cosha.name}</span></h1>
            {cosha.introduction.map(text => <p key={text}><Bold>{text}</Bold></p>)}
          </div>
          <div className="overview-photo animate animate--slide-in">
            <div className="polaroid-picture"><Image src={cosha.photo.src} alt={cosha.photo.alt} width={1600} height={792} sizes="(min-width: 1024px) 40vw, 90vw" priority /></div>
          </div>
        </div>
        <SlideInScripts />
      </section>

      <section className="senate-band" id="message">
        <article className="cosha-message">
          <svg className="message-mark" viewBox="0 0 148 84" fill="currentColor" aria-hidden="true">
            <path id="cosha-quotation" d="M15.5 0C5 13 0 27 0 43c0 25 14 40.5 34 40.5 18 0 30-13.5 30-29.5 0-2-1-3-3-4C44 43 32 34 32 21c0-8 1.5-15 4.5-21z" />
            <use href="#cosha-quotation" x="84" />
          </svg>
          <div className="message-portrait">
            <svg className="message-lines" viewBox="8 8 312 382" fill="none" stroke="currentColor" aria-hidden="true">
              <path id="cosha-corner" d="M16 236V16H192M8 172V8H141" vectorEffect="non-scaling-stroke" />
              <use href="#cosha-corner" transform="rotate(180 164 199)" />
            </svg>
            <Avatar id={convener.id} name={convener.name} shape="portrait" sizes="22rem" />
          </div>
          <div className="message-text">
            <h2>{cosha.message.title}</h2>
            <blockquote>“{cosha.message.text}”</blockquote>
            <div className="message-person">
              <p><b>{convener.name}</b><span>Convener, CoSHA ({term.replace("-", "–")})</span></p>
              <div className="message-contacts">
                <a href={`mailto:${cosha.message.email}`} aria-label={`Email ${cosha.message.email}`} title={cosha.message.email}><MailIcon /></a>
                {cosha.message.phone
                  ? <a href={telHref(cosha.message.phone)} aria-label={`Call ${cosha.message.phone}`} title={cosha.message.phone}><PhoneLineIcon /></a>
                  : <span role="img" aria-label="Phone number unavailable" title="Phone number unavailable"><PhoneLineIcon /></span>}
              </div>
            </div>
          </div>
        </article>
      </section>

      <section className="senate-band" id="halls">
        <h2>Halls Directory</h2>
        <HallCarousel halls={hallPlates} />
      </section>

      <section className="senate-band" id="minutes">
        <h2>Minutes of meetings</h2>
        <MinutesYears years={meetingsByTerm.map(({ term, items }) => ({
          term,
          list: <ul className="paper-list">{items.map(item => {
            const row = <><PdfIcon /><span><b>{item.title}{!item.href && <span className="sr-only">, minutes not available</span>}</b><small>{item.topic}</small></span><time dateTime={item.date}>{longDate(item.date)}</time><ExternalArrow /></>;
            return <li key={item.id}>{item.href
              ? <a href={item.href} target="_blank" rel="noopener">{row}</a>
              : <div>{row}</div>}</li>;
          })}</ul>,
        }))} />
      </section>

      <section className="senate-band" id="papers">
        <h2>Documents</h2>
        <ul className="paper-list">{coshaDocuments.map(item => <li key={item.href}><a href={item.href} target="_blank" rel="noopener">
          <PdfIcon /><b>{item.label}<span className="sr-only">, {item.open}</span></b><ExternalArrow />
        </a></li>)}</ul>
      </section>
    </div>
  </BodiesShell>;
}
