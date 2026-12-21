const names: Record<string, string> = {
  pclub: "Programming Club",
  auv: "Autonomous Underwater Vehicle Team",
  descon: "Design & Construction",
  football: "Football Team",
  financeclub: "Finance Club",
  ecell: "Entrepreneurship Cell",
  "vox-populi": "Vox Populi",
  cwc: "Community Welfare Cell",
};

export function entityTitle(slug: string) {
  return Object.hasOwn(names, slug)
    ? names[slug]
    : slug.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}
