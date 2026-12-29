/** An elephant with its trunk in the air, cut from flat triangles in the colours of the About page's peacock. Every row is a colour and its corners (x, y). */
const gold = "#fcac12", straw = "#fdcf71", cream = "#fce993", orange = "#fc5412", crimson = "#d51252", purple = "#811c71", violet = "#440d46", plum = "#290124";
const lime = "#aece2d", green = "#45b635", teal = "#068593", deep = "#02636a", dark = "#014649";

const facets: [string, string][] = [
  // far legs
  [dark, "150,240 206,250 196,330"], [dark, "150,240 196,330 158,330"], [violet, "262,246 316,244 306,330"], [violet, "262,246 306,330 266,330"],
  // tail
  [teal, "72,120 60,132 40,186"], [deep, "60,132 40,186 32,184"], [plum, "42,182 30,182 28,214"], [plum, "42,182 28,214 44,212"],
  // back
  [green, "128,66 72,112 140,150"], [teal, "72,112 58,190 140,150"], [lime, "128,66 226,52 140,150"], [gold, "226,52 236,150 140,150"], [orange, "226,52 312,66 236,150"], [crimson, "312,66 322,160 236,150"],
  // belly
  [deep, "58,190 140,150 152,250"], [teal, "58,190 152,250 70,262"], [purple, "140,150 236,150 152,250"], [violet, "236,150 152,250 246,266"], [purple, "236,150 322,160 246,266"], [crimson, "322,160 246,266 340,250"], [purple, "322,160 372,196 340,250"],
  // near legs
  [green, "70,240 152,240 78,330"], [teal, "152,240 136,330 78,330"], [lime, "78,318 137,318 136,330"], [lime, "78,318 136,330 77,330"],
  [orange, "292,236 366,210 300,330"], [crimson, "366,210 358,330 300,330"], [gold, "300,318 359,318 358,330"], [gold, "300,318 358,330 299,330"],
  // neck and head
  [purple, "312,66 336,130 322,160"], [crimson, "336,130 322,160 354,214"], [purple, "322,160 354,214 372,196"],
  [gold, "312,66 372,40 336,130"], [straw, "372,40 424,62 384,130"], [gold, "372,40 336,130 384,130"], [cream, "424,62 446,108 384,130"], [straw, "446,108 440,158 384,130"], [gold, "384,130 440,158 396,202"], [orange, "336,130 384,130 396,202"], [crimson, "336,130 396,202 354,214"],
  // trunk, up in the air
  [gold, "446,108 440,158 476,150"], [orange, "440,158 476,150 474,186"], [orange, "476,150 474,186 508,158"], [crimson, "476,150 492,124 508,158"], [purple, "492,124 508,158 522,112"], [crimson, "492,124 498,80 522,112"], [purple, "498,80 522,112 518,64"], [orange, "498,80 518,64 488,48"], [gold, "518,64 488,48 506,34"],
  // tusk
  [cream, "428,162 442,158 484,204"], [straw, "428,162 484,204 430,176"],
  // ear
  [green, "330,74 372,96 318,128"], [lime, "372,96 318,128 366,158"], [teal, "318,128 366,158 320,196"], [green, "366,158 320,196 356,226"], [deep, "320,196 356,226 334,232"], [lime, "372,96 388,140 366,158"], [teal, "388,140 366,158 356,226"],
  // eye
  [plum, "408,96 422,92 426,102"], [plum, "408,96 426,102 414,105"],
];

export function Elephant({ className }: { className?: string }) {
  return <svg className={className} viewBox="24 30 504 300" aria-hidden="true">
    {facets.map(([color, corners]) => <polygon key={color + corners} fill={color} stroke={color} strokeWidth=".6" strokeLinejoin="round" points={corners} />)}
  </svg>;
}
