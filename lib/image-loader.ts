// Used only for the GitHub Pages build: serves local images from under the repository's sub-path.
export default function imageLoader({ src }: { src: string; width: number; quality?: number }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return /^https?:/.test(src) ? src : `${base}${src}`;
}
