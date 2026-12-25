import Image from "next/image";
import { personImage } from "@/lib/people";

/** A person's photo, or a neutral avatar until the photo is added to public/content/images/people/<id>.jpg. */
export function Avatar({ id, name, image, shape = "square", sizes = "(max-width: 900px) 40vw, 14rem" }: {
  id: string; name: string; image?: string | null; shape?: "square" | "portrait" | "round" | "card"; sizes?: string;
}) {
  const src = personImage(id, image);
  return <span className="avatar" data-shape={shape} data-placeholder={src ? undefined : ""}>
    {src
      ? <Image src={src} alt={name} fill sizes={sizes} />
      : <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice" role="img" aria-label={`No photo yet for ${name}`}>
          <rect width="100" height="100" fill="currentColor" opacity=".14" />
          <circle cx="50" cy="38" r="17" fill="currentColor" opacity=".5" />
          <path d="M16 100c0-23 15-38 34-38s34 15 34 38z" fill="currentColor" opacity=".5" />
        </svg>}
  </span>;
}
