import fs from "node:fs";
import path from "node:path";
import { everyone, imageById } from "@/lib/holders";

const dir = path.join(process.cwd(), "public", "content", "images", "people");
/** An image in data/<year>/ is always the path of a file in public/content/images/. An embedded picture (base64), a link to another site or a missing file stops the build. */
for (const { name, post, image } of everyone) {
  if (!image) continue;
  if (!/^\/content\/images\/[^:;,?#]+\.(jpe?g|png|webp|avif|svg)$/i.test(image)) throw new Error(`data/: the image of ${name || post} must be a file path such as /content/images/people/full-name.jpg, not "${image.slice(0, 40)}…"`);
  if (!fs.existsSync(path.join(process.cwd(), "public", image))) throw new Error(`data/: the image of ${name || post} is missing: public${image}`);
}

const extensions = ["jpg", "jpeg", "png", "webp", "avif", "svg"];

/**
 * Photo for a person. Drop a file named after the person's `id` into
 * public/content/images/people/ (e.g. president.jpg) and it appears automatically.
 * An `image` path in the person’s JSON (data/<year>/) wins. Returns null to show the avatar.
 */
export function personImage(id: string, explicit?: string | null): string | null {
  if (explicit) return explicit;
  if (imageById[id]) return imageById[id];
  for (const ext of extensions) {
    if (fs.existsSync(path.join(dir, `${id}.${ext}`))) return `/content/images/people/${id}.${ext}`;
  }
  return null;
}
