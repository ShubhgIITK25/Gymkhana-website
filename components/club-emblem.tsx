import Image from "next/image";
import { emblemFrame } from "@/lib/emblems";

/** A group's logo, or its monogram, in a round disc. `dial` adds the instrument ring used on deck cards. */
export function ClubEmblem({ logo, name, monogram, size = "sm", dial = false }: {
  logo?: string | null; /** Empty when the name is printed next to it. */ name?: string; monogram?: string; size?: "sm" | "md" | "lg"; dial?: boolean;
}) {
  if (!logo && !monogram) return null;
  const frame = logo ? emblemFrame(logo) : null;
  const px = { sm: 48, md: 64, lg: 160 }[size];
  return <span className="emblem" data-size={size} data-monogram={logo ? undefined : ""}>
    {dial && <svg className="emblem-dial" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="47" pathLength="120" strokeWidth="2.4" strokeDasharray=".3 .7" strokeDashoffset=".15" opacity=".6" />
      <circle cx="50" cy="50" r="46.4" pathLength="120" strokeWidth="4.4" strokeDasharray=".5 9.5" strokeDashoffset=".25" />
    </svg>}
    <span className="emblem-disc" style={frame ? { background: frame.ground } : undefined}>
      {logo && frame
        ? <Image src={logo} alt={name ? `${name} logo` : ""} width={px} height={px} sizes={`${px}px`} loading={dial ? "eager" : "lazy"} draggable={false} style={{ transform: `scale(${frame.scale})` }} />
        : <span aria-hidden="true" data-length={monogram?.length}>{monogram}</span>}
    </span>
  </span>;
}
