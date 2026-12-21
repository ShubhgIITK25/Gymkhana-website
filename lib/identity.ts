import fs from "node:fs";
import path from "node:path";
import identity from "@/content/bodies/identity.json";

const dir = path.join(process.cwd(), "public", "content", "images", "logos");
const extensions = ["png", "svg", "jpg", "jpeg", "webp", "avif"];

export type GroupIdentity = { logo: string | null; website?: string; github?: string };

const groups = identity.groups as Record<string, { website?: string; github?: string }>;

/** Logo and links for a group. The logo is public/content/images/logos/<slug>.png (or .svg/.jpg/.webp). */
export function identityFor(slug: string): GroupIdentity {
  let logo: string | null = null;
  for (const ext of extensions) {
    if (fs.existsSync(path.join(dir, `${slug}.${ext}`))) { logo = `/content/images/logos/${slug}.${ext}`; break; }
  }
  return { logo, website: groups[slug]?.website, github: groups[slug]?.github };
}

export const prettyUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** Logo paths for every group that has one, keyed by slug. */
export function allLogos(slugs: readonly string[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const slug of slugs) { const { logo } = identityFor(slug); if (logo) out[slug] = logo; }
  return out;
}
