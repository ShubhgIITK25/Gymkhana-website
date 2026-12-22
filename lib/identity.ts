import fs from "node:fs";
import path from "node:path";
import identity from "@/content/bodies/identity.json";

const dir = path.join(process.cwd(), "public", "content", "images", "logos");
const extensions = ["png", "svg", "jpg", "jpeg", "webp", "avif"];

/** Links a group can have in identity.json. Each one appears on its card once it is filled in. */
export type GroupLinks = { website?: string; github?: string; instagram?: string; email?: string };
export type GroupIdentity = GroupLinks & { logo: string | null };

const groups = identity.groups as Record<string, GroupLinks>;

/** Logo and links for a group. The logo is public/content/images/logos/<slug>.png (or .svg/.jpg/.webp). */
export function identityFor(slug: string): GroupIdentity {
  let logo: string | null = null;
  for (const ext of extensions) {
    if (fs.existsSync(path.join(dir, `${slug}.${ext}`))) { logo = `/content/images/logos/${slug}.${ext}`; break; }
  }
  const { website, github, instagram, email } = groups[slug] ?? {};
  return { logo, website, github, instagram, email };
}

export const prettyUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** Logo paths for every group that has one, keyed by slug. */
export function allLogos(slugs: readonly string[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const slug of slugs) { const { logo } = identityFor(slug); if (logo) out[slug] = logo; }
  return out;
}

/** Logo and links for many groups at once, keyed by slug. Used by the club card deck. */
export const identitiesFor = (slugs: readonly string[]): Record<string, GroupIdentity> => Object.fromEntries(slugs.map(slug => [slug, identityFor(slug)]));
