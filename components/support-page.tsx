import type { ReactNode } from "react";
import { AlertIcon, AmbulanceIcon, BuildingIcon, ChatIcon, ChevronDownIcon, FlameIcon, FooterArrow, InfoIcon, ListeningHeartIcon, MailLineIcon, MedicalCrossIcon, PhoneLineIcon, ProhibitedIcon, RescueIcon, ScaleIcon, ShieldIcon, SirenIcon } from "@/components/icons";
import { telHref } from "@/components/rich-text";
import { OriginalFooter } from "@/components/site-footer";
import { OriginalHeader } from "@/components/site-header";
import { CouncilScripts } from "@/components/snt-scripts";
import support from "@/content/support/content.json";
import { everyone } from "@/lib/holders";

type ContactItem = { name: string; note?: string; phones?: string[]; emails?: string[] };
type PanelItem = { icon?: string; title: string; text?: string; contacts: ContactItem[]; links?: { href: string; label: string }[] };

const { emergency, safety, health, ombudsperson, institute, gymkhana } = support;
/** By the `icon` of each number and panel in the content. */
const icons: Record<string, typeof ShieldIcon> = {
  security: ShieldIcon, health: MedicalCrossIcon, ambulance: AmbulanceIcon, fire: FlameIcon, police: SirenIcon, wellbeing: ListeningHeartIcon,
  ragging: ProhibitedIcon, national: RescueIcon, scale: ScaleIcon, chat: ChatIcon, phone: PhoneLineIcon, office: BuildingIcon, info: InfoIcon,
};
/** This year's office-bearers from data/<year>/, each with the email of the post. */
const officers = gymkhana.officers.map(({ id, email }) => {
  const holder = everyone.find(person => person.id === id)!;
  return { ...holder, ...holder.leadership, id, email };
});

const Mail = ({ email }: { email: string }) => <a className="gr-mail" href={`mailto:${email}`}><MailLineIcon />{email}</a>;

/** A link to an official page, in a new tab. */
const Out = ({ href, label }: { href: string; label: string }) =>
  <a className="gr-out" href={href} target="_blank" rel="noopener noreferrer">{label}<FooterArrow /><span className="u-hidden"> (opens in a new tab)</span></a>;

/** One office or service: what it is for, its numbers and emails, and its own page. With `fold`, a dropdown that starts closed. */
function Panel({ icon, title, text, contacts, links = [], fold, children }: PanelItem & { fold?: boolean; children?: ReactNode }) {
  const Icon = icon ? icons[icon] : null;
  const head = <>{Icon && <Icon />}<div><h3>{title}</h3>{text && <p>{text}</p>}</div></>;
  const body = <>
    <ul className="gr-contacts" role="list">{contacts.map(({ name, note, phones = [], emails = [] }) => <li key={name}>
      <div><b>{name}</b>{note && <small>{note}</small>}</div>
      <div className="gr-ways">{phones.map(phone => <a key={phone} className="gr-tel" href={telHref(phone)}><PhoneLineIcon />{phone}</a>)}{emails.map(email => <Mail key={email} email={email} />)}</div>
    </li>)}</ul>
    {children}
    {links.length > 0 && <div className="gr-panel__links">{links.map(link => <Out key={link.href} {...link} />)}</div>}
  </>;
  return fold
    ? <details className="gr-panel gr-fold"><summary className="gr-panel__head">{head}<ChevronDownIcon /></summary><div className="gr-fold__body">{body}</div></details>
    : <article className="gr-panel"><div className="gr-panel__head">{head}</div>{body}</article>;
}

/** Support and contact: a directory of emergency numbers, the offices for grievances and wellbeing, and the Gymkhana. */
export function SupportPage() {
  return <>
    <div className="original sa gr">
      <OriginalHeader />
      <div id="content" className="page" role="main">
        <div className="gr-top"><div className="gr-inner container">
          <h1>Support &amp; Contact</h1>
        </div></div>

        <div className="gr-body"><div className="gr-inner container">
          <section className="gr-emergency" id="emergency" aria-labelledby="emergency-title">
            <AlertIcon />
            <h2 id="emergency-title">Emergency contacts</h2>
            <ul role="list">{emergency.map(item => {
              const Icon = icons[item.icon];
              return <li key={item.name}><a href={telHref(item.number)}><Icon /><span><small>{item.label}</small><b>{item.number}</b></span><PhoneLineIcon /></a></li>;
            })}</ul>
          </section>

          <section className="gr-section" id="safety" aria-labelledby="safety-title">
            <h2 id="safety-title">Safety &amp; Reporting</h2>
            <div className="gr-grid gr-grid--3">{safety.map(item => <Panel key={item.title} fold {...item} />)}</div>
          </section>

          <section className="gr-section" id="health" aria-labelledby="health-title">
            <h2 id="health-title">Health &amp; Wellbeing</h2>
            <div className="gr-grid">{health.map(item => <Panel key={item.title} fold {...item} />)}</div>
          </section>

          <section className="gr-omb" id="ombudsperson" aria-labelledby="ombudsperson-title">
            <ScaleIcon />
            <div>
              <h2 id="ombudsperson-title">{ombudsperson.title}</h2>
              <p><b>{ombudsperson.contact.name}</b> <Mail email={ombudsperson.contact.emails[0]} /></p>
              <Out {...ombudsperson.link} />
            </div>
          </section>

          <section className="gr-section" id="institute" aria-labelledby="institute-title">
            <h2 id="institute-title">Institute contacts</h2>
            <div className="gr-grid">{institute.map(item => <Panel key={item.title} fold {...item} />)}</div>
          </section>

          <section className="gr-section" id="gymkhana" aria-labelledby="gymkhana-title">
            <h2 id="gymkhana-title">Reach the Gymkhana</h2>
            <div className="gr-reach">
              <Panel title="Gymkhana Office" text={gymkhana.address} contacts={gymkhana.desks}>
                <iframe className="gr-map" title="Map of New SAC, IIT Kanpur" src={gymkhana.map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </Panel>
              <div className="gr-panel">
                <h3 className="gr-people__title">Student Representatives</h3>
                <ul className="gr-people" role="list">{officers.map(officer => <li key={officer.id}>
                  <div><h4>{officer.post}, {officer.unit}</h4><p>{officer.name}</p></div>
                  <Mail email={officer.email} />
                </li>)}</ul>
              </div>
            </div>
          </section>
        </div></div>
      </div>
      <OriginalFooter />
    </div>
    <CouncilScripts />
  </>;
}
