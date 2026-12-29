"use client";

import { useEffect, useRef, useState } from "react";
import { MailIcon } from "@/components/icons";

/** The email icon of a person's card: copies the address and says so for two seconds. Where the browser does not allow copying, it opens the email app. */
export function CopyEmail({ email, name }: { email: string; name: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      window.location.href = `mailto:${email}`;
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };
  return <div className="copy-email">
    <button type="button" onClick={copy} aria-label={`Copy the email address of ${name}`} title={`Copy ${email}`}><MailIcon /></button>
    <p className="copy-email__note" role="status">{copied && "Email copied"}</p>
  </div>;
}
