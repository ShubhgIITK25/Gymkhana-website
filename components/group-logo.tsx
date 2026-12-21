import Image from "next/image";

/** A group's logo in a small tile. Pass the logo path from identityFor(); renders nothing without one. */
export function GroupLogo({ src, name, size = "sm" }: { src?: string | null; name: string; size?: "sm" | "lg" }) {
  if (!src) return null;
  const px = size === "lg" ? 128 : 48;
  return <span className="group-logo" data-size={size}><Image src={src} alt={`${name} logo`} width={px} height={px} sizes={`${px}px`} /></span>;
}
