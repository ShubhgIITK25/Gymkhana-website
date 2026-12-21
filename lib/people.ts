import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "public", "content", "images", "people");
const extensions = ["jpg", "jpeg", "png", "webp", "avif", "svg"];

/**
 * Photo for a person. Drop a file named after the person's `id` into
 * public/content/images/people/ (e.g. president.jpg) and it appears automatically.
 * An explicit `image` path in the JSON wins. Returns null to show the avatar.
 */
export function personImage(id: string, explicit?: string | null): string | null {
  if (explicit) return explicit;
  for (const ext of extensions) {
    if (fs.existsSync(path.join(dir, `${id}.${ext}`))) return `/content/images/people/${id}.${ext}`;
  }
  return null;
}
