import Link from "next/link";
import { telHref } from "@/components/rich-text";
import { OriginalFooter } from "@/components/site-footer";
import { OriginalHeader } from "@/components/site-header";
import { CouncilScripts } from "@/components/snt-scripts";
import support from "@/content/support/content.json";

const { urgent, confidential, help, everyday, unresolved, feedback } = support.grievances;
const emergencyNumber = (name: string) => support.emergency.find(item => item.name === name)!.numbers[0];
const email = feedback.emails[0];

/** An office with its phone and email. */
function Contact({ name, phones = [], emails = [] }: { name: string; phones?: string[]; emails?: string[] }) {
  return <li><span className="gr-contact__name">{name}</span>
    {phones.map(phone => <a key={phone} className="gr-contact__phone" href={telHref(phone)}>{phone}</a>)}
    {emails[0] && <a className="gr-contact__email" href={`mailto:${emails[0]}`}>{emails[0]}</a>}
  </li>;
}

/** The home page's link with an arrow. */
function Onward({ links }: { links: { href: string; label: string }[] }) {
  return <ul className="link-list link-list--inline chevrons-list chevrons-list_teal gr-onward" role="list">{links.map(({ href, label }) => <li key={href}>{/^https?:/.test(href)
    ? <a href={href} rel="noopener noreferrer">{label}<span className="u-hidden"> (opens another site)</span></a>
    : <Link href={href}>{label}</Link>}</li>)}</ul>;
}

/** Grievances and feedback, in the home page's own sections. */
export function GrievancesPage() {
  return <>
    <div className="original sa gr">
      <OriginalHeader />
      <div id="content" className="page" role="main">
        <div id="hero" className="hero"><div className="hero__content container px-4">
          <h1 className="hero__heading">Grievances and feedback <span className="hero__institution">Pick the office that handles your concern</span></h1>
        </div></div>

        <div className="audience-gateway gr-urgent" role="region" aria-label="Emergency numbers">
          <p><strong>In danger now?</strong> Call either number, 24 hours a day.</p>
          <ul className="stat-group" role="list">
            {urgent.map(item => <li key={item.name} className="stat"><a href={telHref(emergencyNumber(item.name))}><span className="stat__value">{emergencyNumber(item.name)}</span><span className="stat__text">{item.label}</span></a></li>)}
          </ul>
          <p><Link href="/contact#emergency">All emergency numbers</Link></p>
        </div>

        <section className="section section--white" id="help" aria-labelledby="help-title">
          <div className="section__inner section__inner--small container">
            <h2 className="section__heading" id="help-title">Harassment, ragging and discrimination</h2>
            <p className="gr-lead">Call or write to these offices directly. This site does not collect complaints itself. Not sure who to ask? Write in confidence to the Dean of Student Affairs at <a href={`mailto:${confidential}`}>{confidential}</a>.</p>
            <ul className="gr-topics" role="list">{help.map(item => <li key={item.title} className="gr-topic">
              <h3 className="sa-subheading">{item.title}</h3>
              <p>{item.text}</p>
              <ul className="gr-contacts" role="list">{item.contacts.map(contact => <Contact key={contact.name} {...contact} />)}</ul>
              <Onward links={item.more ? [item, item.more] : [item]} />
            </li>)}</ul>
          </div>
        </section>

        <section className="section section--usfgreen section--dark section--gradient-left section--top-desc-tint" id="everyday" aria-labelledby="everyday-title">
          <div className="section__inner section__inner--small container">
            <h2 className="section__heading" id="everyday-title">Halls, fees and academics</h2>
            <ul className="gr-cards" role="list">{everyday.map(item => <li key={item.title} className="initiatives__card">
              <div className="initiatives__content">
                <h3 className="initiatives__title">{item.title}</h3>
                <p>{item.text}</p>
                {item.href.startsWith("/") ? <Link href={item.href}>{item.label}</Link> : <a href={item.href} rel="noopener noreferrer">{item.label}<span className="u-hidden"> (opens another site)</span></a>}
              </div>
            </li>)}</ul>
          </div>
        </section>

        <section className="section section--sand section--top-desc-solid" id="unresolved" aria-labelledby="unresolved-title">
          <div className="section__inner section__inner--small container">
            <h2 className="section__heading" id="unresolved-title">If it isn’t resolved</h2>
            <ul className="gr-topics" role="list">{unresolved.map(item => <li key={item.title} className="gr-topic">
              <h3 className="sa-subheading">{item.title}</h3>
              <p>{item.text}</p>
              <Onward links={[item]} />
            </li>)}</ul>
          </div>
        </section>

        <section className="section section--evergreen section--dark section--top-desc-tint" id="feedback" aria-labelledby="feedback-title">
          <div className="section__inner section__inner--small grid grid-col-12-sm align-ai-start-sm gap-6 gap-7-sm container">
            <div className="grid-col-span-6-sm">
              <h2 className="section__heading" id="feedback-title">Feedback for the Gymkhana</h2>
              <div className="section__description"><p>Have a suggestion for the Gymkhana, its councils or its clubs? Write to the President.</p><p>For anything confidential, use the <a href="#help">contacts above</a> instead.</p></div>
            </div>
            <div className="grid-col-span-6-sm gr-write">
              <h3 className="sa-subheading">{feedback.name}</h3>
              <p><a href={`mailto:${email}`}>{email}</a></p>
              <a className="button" href={`mailto:${email}?subject=${encodeURIComponent("Feedback for the Gymkhana")}`}>Write to the President</a>
              <h3 className="sa-subheading gr-forms__title">Or fill in a form</h3>
              <ul className="gr-forms" role="list">{feedback.forms.map(form => <li key={form.href}><a href={form.href} rel="noopener noreferrer">{form.label}<span className="u-hidden"> (opens another site)</span></a><span>{form.text}</span></li>)}</ul>
            </div>
          </div>
        </section>
      </div>
      <OriginalFooter />
    </div>
    <CouncilScripts />
  </>;
}
