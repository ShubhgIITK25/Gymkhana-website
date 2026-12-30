import Image from "next/image";
import Link from "next/link";
import { BodiesShell } from "@/components/bodies-shell";
import { DownloadIcon, ExternalIcon } from "@/components/icons";
import { RichText, telHref } from "@/components/rich-text";
import { serviceBySlug, serviceGroupOf, servicesIndex, type ServiceContact, type ServiceSection } from "@/lib/services";

// A plain download link does not get the GitHub Pages folder added by Next, so it is added here.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function Phones({ phones }: { phones: readonly string[] }) {
  return <span className="info-numbers">{phones.map(phone => <a key={phone} href={telHref(phone)}>{phone}</a>)}</span>;
}

export function Contacts({ items }: { items: readonly ServiceContact[] }) {
  return <ul className="info-contacts svc-contacts">{items.map(item => <li key={item.name}><b>{item.name}</b>
    {item.detail && <span>{item.detail}</span>}
    {item.phones && <Phones phones={item.phones} />}
    {item.emails?.map(email => <a key={email} href={`mailto:${email}`}>{email}</a>)}
  </li>)}</ul>;
}

/** On phones each row becomes a small block, so nothing scrolls sideways. */
function Table({ caption, columns, rows }: { caption: string; columns: readonly string[]; rows: readonly (readonly string[])[] }) {
  return <table className="svc-table" data-wide={columns.length > 2 || undefined}>
    <caption className="sr-only">{caption}</caption>
    <thead><tr>{columns.map((column, index) => <th key={index} scope="col">{column || <span className="sr-only">Item</span>}</th>)}</tr></thead>
    <tbody>{rows.map((row, index) => <tr key={index}>{row.map((value, column) => column === 0
      ? <th key={column} scope="row"><RichText>{value}</RichText></th>
      : <td key={column} data-label={columns[column]} data-empty={value ? undefined : ""}>{value && <span><RichText>{value}</RichText></span>}</td>)}</tr>)}</tbody>
  </table>;
}

function Section({ section }: { section: ServiceSection }) {
  const headingId = `${section.id}-title`;
  return <div className="svc-section bodies-detail" id={section.id} role="region" aria-labelledby={headingId}>
    <div className="info-lead"><h2 id={headingId}>{section.heading}</h2>
      {section.lead && <p className="svc-lead">{section.lead.label}{section.lead.phones.length > 0 && <Phones phones={section.lead.phones} />}{section.lead.email && <span className="info-numbers"><a href={`mailto:${section.lead.email}`}>{section.lead.email}</a></span>}</p>}
    </div>
    <div className="bodies-detail-copy">
      {section.text?.map(text => <p key={text}><RichText>{text}</RichText></p>)}
      {section.image && <figure className="svc-figure"><Image src={section.image.src} alt={section.image.alt} width={section.image.width} height={section.image.height} sizes="(max-width: 900px) 90vw, 55vw" /></figure>}
      {section.facts && <dl className="svc-facts">{section.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
      {section.table && <Table caption={section.heading} columns={section.table.columns} rows={section.table.rows} />}
      {section.list && <ul className="svc-list">{section.list.map(item => <li key={item}><RichText>{item}</RichText></li>)}</ul>}
      {section.steps && <ol className="svc-steps">{section.steps.map(item => <li key={item}><RichText>{item}</RichText></li>)}</ol>}
      {section.files && <ul className="svc-rows">{section.files.map(item => <li key={item.file}><a href={`${base}/documents/forms/${item.file}`} download><b>{item.title}</b><span>{item.text}</span><em>PDF<DownloadIcon /></em></a></li>)}</ul>}
      {section.faqs && <div className="svc-faqs">{section.faqs.map(item => <details key={item.q}><summary>{item.q}</summary><p><RichText>{item.a}</RichText></p></details>)}</div>}
      {section.contacts && <Contacts items={section.contacts} />}
      {section.links && <ul className="svc-rows">{section.links.map(item => <li key={item.href}>{/^https?:/.test(item.href)
        ? <a href={item.href} rel="noopener noreferrer"><b>{item.title}</b><span>{item.text}</span><em>{item.label}<ExternalIcon /><span className="sr-only"> (opens another site)</span></em></a>
        : <Link href={item.href}><b>{item.title}</b><span>{item.text}</span><em>{item.label}</em></Link>}</li>)}</ul>}
      {section.note && <p className="svc-note"><RichText>{section.note}</RichText></p>}
    </div>
  </div>;
}

function Alert({ text, phones }: { text: string; phones: readonly string[] }) {
  return <div className="svc-alert"><p>{text}</p>{phones.length > 0 && <Phones phones={phones} />}</div>;
}

export function ServicesHub() {
  return <BodiesShell title={servicesIndex.title} description={servicesIndex.description} image="/content/images/gallery/campus-lecture-garden.webp" imageAlt="Brick terraces and a paved path in front of the Lecture Hall Complex, with tall white clouds behind">
    <Alert text="In an emergency, call the Health Centre or the security control room. Both answer 24 hours a day." phones={["0512-259-7222", "0512-259-7999"]} />
    {servicesIndex.groups.map(group => <div key={group.id} id={group.id} className="svc-section bodies-detail" role="region" aria-labelledby={`${group.id}-title`}>
      <div className="info-lead"><h2 id={`${group.id}-title`}>{group.title}</h2><p>{group.text}</p></div>
      <ul className="svc-rows">{group.pages.map(page => <li key={page.slug}><Link href={`/services/${page.slug}`}><b>{serviceBySlug(page.slug).short}</b><span>{page.text}</span></Link></li>)}</ul>
    </div>)}
  </BodiesShell>;
}

export function ServicePageView({ slug }: { slug: string }) {
  const page = serviceBySlug(slug);
  const tabs = [...serviceGroupOf(slug).pages.map(item => ({ label: serviceBySlug(item.slug).short, href: `/services/${item.slug}` })), { label: "All services", href: "/services" }];
  return <BodiesShell title={page.title} description={page.description} tabs={tabs} current={`/services/${slug}`} image={page.image} imageAlt={page.imageAlt} imageFocus={page.imageFocus}>
    {page.alert && <Alert {...page.alert} />}
    {page.sections.length > 3 && <nav className="svc-contents" aria-label="On this page"><p>On this page</p><ul>{page.sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.heading}</a></li>)}</ul></nav>}
    {page.sections.map(section => <Section key={section.id} section={section} />)}
    <p className="bodies-source svc-source">Taken from {page.source} on the IIT Kanpur website, checked on {page.checked}. Timings and people change, so call before you travel or rely on a date.</p>
  </BodiesShell>;
}
