import Link from "next/link";
import { Fragment } from "react";

/** Text from the content file, with **bold** words. */
export function Bold({ children }: { children: string }) {
  return <>{children.split("**").map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : part)}</>;
}

export const telHref = (value: string) => `tel:${value.replace(/[^\d+]/g, "")}`;

// An email address, a phone number written with hyphens, or a [label](/page) link.
const pattern = /\[([^\]]+)\]\((\/[^)\s]*)\)|([\w.]+@[\w-]+(?:\.[\w-]+)+)|(\b(?:0512|1800)-\d{3}-\d{4}\b)/g;

/** Plain text from a content file, with emails, phone numbers and [label](/page) turned into links. */
export function RichText({ children }: { children: string }) {
  const out: React.ReactNode[] = []; let last = 0;
  for (const match of children.matchAll(pattern)) {
    const [whole, label, href, email, phone] = match;
    if (match.index > last) out.push(children.slice(last, match.index));
    out.push(label ? <Link href={href}>{label}</Link> : email ? <a href={`mailto:${email}`}>{email}</a> : <a className="nowrap" href={telHref(phone)}>{phone}</a>);
    last = match.index + whole.length;
  }
  if (last < children.length) out.push(children.slice(last));
  return <>{out.map((part, index) => <Fragment key={index}>{part}</Fragment>)}</>;
}
