import { Avatar } from "@/components/avatar";
import { CopyEmail } from "@/components/copy-email";
import { GitHubIcon, InstagramIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import type { Holder } from "@/lib/holders";

/** A person's card on the Senate and Leadership pages. A post nobody is listed for yet reads "To be announced". */
export function OfficerProfile({ officer, post = officer.post, heading: Heading = "h3" }: {
  officer: Holder; post?: string; heading?: "h3" | "h4";
}) {
  const name = officer.name || "To be announced";
  const profiles = [
    { label: "LinkedIn", href: officer.linkedin, Icon: LinkedInIcon },
    { label: "Instagram", href: officer.instagram, Icon: InstagramIcon },
    { label: "GitHub", href: officer.github, Icon: GitHubIcon },
  ];
  return <article className="senate-profile">
    <Avatar id={officer.id ?? officer.post} name={name} image={officer.image} sizes="300px" />
    <div className="senate-profile-body">
      <Heading>{name}</Heading>
      <p>{post}</p>
      <div className="senate-social">
        {profiles.map(({ label, href, Icon }) => href
          ? <a key={label} href={href} aria-label={`${label} for ${name}`} title={label}><Icon /></a>
          : <span key={label} role="img" aria-label={`${label} unavailable`} title={`${label} unavailable`}><Icon /></span>)}
        {officer.email
          ? <CopyEmail email={officer.email} name={name} />
          : <span role="img" aria-label="Email unavailable" title="Email unavailable"><MailIcon /></span>}
      </div>
    </div>
  </article>;
}
