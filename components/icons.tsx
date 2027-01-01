import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;
const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false } as const;

export const CalendarIcon = (p: IconProps) => <svg {...base} {...p}><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>;
export const SparkIcon = (p: IconProps) => <svg {...base} {...p}><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" /><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></svg>;
export const HeartIcon = (p: IconProps) => <svg {...base} {...p}><path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z" /></svg>;
export const CompassIcon = (p: IconProps) => <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5 5-2Z" /></svg>;
export const ImageIcon = (p: IconProps) => <svg {...base} {...p}><rect x="3.5" y="4.5" width="17" height="15" rx="2.5" /><circle cx="9" cy="10" r="1.6" /><path d="M20.5 16l-4.6-4.6a1.5 1.5 0 0 0-2.1 0L5 19.5" /></svg>;
export const ArrowIcon = (p: IconProps) => <svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export const ExternalIcon = (p: IconProps) => <svg {...base} {...p}><path d="M8 16L17 7M9 7h8v8" /></svg>;
/** The arrow the footer draws; it needs the footer on the page. */
export const FooterArrow = () => <svg viewBox="0 0 16 16" aria-hidden="true"><use href="#gymkhana-footer-external-arrow" /></svg>;
export const SearchIcon = (p: IconProps) => <svg {...base} {...p}><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>;
export const PinIcon = (p: IconProps) => <svg {...base} {...p}><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.4" /></svg>;
export const ClockIcon = (p: IconProps) => <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
export const GlobeIcon = (p: IconProps) => <svg {...base} strokeWidth={1.5} {...p}><path d="M12 21a9 9 0 0 0 8.716-6.747M12 21a9 9 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a9 9 0 0 1 7.843 4.582M12 3a9 9 0 0 0-7.843 4.582m15.686 0A11.95 11.95 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A9 9 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.9 17.9 0 0 1 12 16.5a17.9 17.9 0 0 1-8.716-2.247m0 0A9 9 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" /></svg>;
export const MailIcon = (p: IconProps) => <svg {...base} {...p}><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" /><path d="M4 7.5l8 6 8-6" /></svg>;
/* Lucide, phone. ISC License. */
export const PhoneLineIcon = (p: IconProps) => <svg {...base} {...p}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" /></svg>;
export const EnvelopeIcon = (p: IconProps) => <svg {...base} fill="currentColor" stroke="none" {...p}>
  <path d="M2 6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5L12 13 2 6.5Z" />
  <path d="m2 8.7 9.5 6.2a1 1 0 0 0 1 0L22 8.7v8.8a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 17.5Z" />
</svg>;
export const PhoneIcon = (p: IconProps) => <svg {...base} fill="currentColor" stroke="none" {...p}>
  <path d="M5 2.5h2.8a1.5 1.5 0 0 1 1.4 1l1.5 4.2a1.5 1.5 0 0 1-.4 1.6l-2 1.9a13 13 0 0 0 4.5 4.5l1.9-2a1.5 1.5 0 0 1 1.6-.4l4.2 1.5a1.5 1.5 0 0 1 1 1.4V19a2.5 2.5 0 0 1-2.7 2.5A18.5 18.5 0 0 1 2.5 5.2 2.5 2.5 0 0 1 5 2.5Z" />
</svg>;
/* GitHub Octicons, mark-github-24. MIT License.
Copyright (c) 2026 GitHub Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
export const GitHubIcon = (p: IconProps) => <svg {...base} {...p}><path stroke="none" fill="currentColor" d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943" /></svg>;
export const BookIcon = (p: IconProps) => <svg {...base} {...p}><path d="M5 4.5h8.5a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3V4.5Z" /><path d="M16.5 8H19v12h-2.5M8 16.5h8.5" /></svg>;
export const ChatIcon = (p: IconProps) => <svg {...base} {...p}><path d="M20 12a7.5 7.5 0 0 1-11 6.6L4 20l1.4-4.6A7.5 7.5 0 1 1 20 12Z" /></svg>;
export const LifebuoyIcon = (p: IconProps) => <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.6" /><path d="M5.6 5.6l3.8 3.8M14.6 14.6l3.8 3.8M18.4 5.6l-3.8 3.8M9.4 14.6l-3.8 3.8" /></svg>;
export const UsersIcon = (p: IconProps) => <svg {...base} {...p}><circle cx="9" cy="9" r="3.2" /><path d="M3 19c.5-3.2 2.9-5 6-5s5.5 1.8 6 5M16 6.2a3.2 3.2 0 0 1 0 5.6M18 14.4c1.6.7 2.7 2.2 3 4.6" /></svg>;
export const FlipIcon = (p: IconProps) => <svg {...base} {...p}><path d="M5 9.5A7.5 7.5 0 0 1 18.6 8M19 4v4.5h-4.5M19 14.5A7.5 7.5 0 0 1 5.4 16M5 20v-4.5h4.5" /></svg>;
export const PlusIcon = (p: IconProps) => <svg {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>;
export const DownloadIcon = (p: IconProps) => <svg {...base} {...p}><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" /></svg>;
export const ChevronDownIcon = (p: IconProps) => <svg {...base} strokeWidth={2.4} {...p}><path d="m6 9 6 6 6-6" /></svg>;
export const ChevronLeftIcon = (p: IconProps) => <svg {...base} strokeWidth={2} {...p}><path d="m15 18-6-6 6-6" /></svg>;
export const ChevronRightIcon = (p: IconProps) => <svg {...base} strokeWidth={2} {...p}><path d="m9 18 6-6-6-6" /></svg>;
export const CloseIcon = (p: IconProps) => <svg {...base} strokeWidth={2} {...p}><path d="M18 6 6 18M6 6l12 12" /></svg>;
export const CardsIcon = (p: IconProps) => <svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="M6.5 9.5h2M11.5 9.5h6M6.5 14.5h2M11.5 14.5h6" /></svg>;
export const TextIcon = (p: IconProps) => <svg {...base} strokeWidth={2} strokeLinecap="butt" {...p}><path d="M3 7h18M3 12h18M3 17h12" /></svg>;
export const CaretIcon = (p: IconProps) => <svg {...base} fill="currentColor" stroke="none" {...p}><path d="m7 10 5 5 5-5Z" /></svg>;
export const DatesIcon = (p: IconProps) => <svg {...base} fill="currentColor" stroke="none" {...p}><path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 16H5V9h14v11Z" /></svg>;
export const GridIcon = (p: IconProps) => <svg {...base} {...p}><rect x="3.5" y="4.5" width="17" height="15" rx="1.5" /><path d="M3.5 9.5h17M3.5 14.5h17M9.2 4.5v15M14.8 4.5v15" /></svg>;
export const MenuIcon = (p: IconProps) => <svg {...base} strokeWidth={2.2} {...p}><path d="M4 6.5h16M4 12h16M4 17.5h16" /></svg>;
export const InstagramIcon = (p: IconProps) => <svg viewBox="0 0 640 640" aria-hidden="true" focusable="false" {...p}><path fill="currentColor" d="M320.3 205C256.8 204.8 205.2 256.2 205 319.7C204.8 383.2 256.2 434.8 319.7 435C383.2 435.2 434.8 383.8 435 320.3C435.2 256.8 383.8 205.2 320.3 205zM319.7 245.4C360.9 245.2 394.4 278.5 394.6 319.7C394.8 360.9 361.5 394.4 320.3 394.6C279.1 394.8 245.6 361.5 245.4 320.3C245.2 279.1 278.5 245.6 319.7 245.4zM413.1 200.3C413.1 185.5 425.1 173.5 439.9 173.5C454.7 173.5 466.7 185.5 466.7 200.3C466.7 215.1 454.7 227.1 439.9 227.1C425.1 227.1 413.1 215.1 413.1 200.3zM542.8 227.5C541.1 191.6 532.9 159.8 506.6 133.6C480.4 107.4 448.6 99.2 412.7 97.4C375.7 95.3 264.8 95.3 227.8 97.4C192 99.1 160.2 107.3 133.9 133.5C107.6 159.7 99.5 191.5 97.7 227.4C95.6 264.4 95.6 375.3 97.7 412.3C99.4 448.2 107.6 480 133.9 506.2C160.2 532.4 191.9 540.6 227.8 542.4C264.8 544.5 375.7 544.5 412.7 542.4C448.6 540.7 480.4 532.5 506.6 506.2C532.8 480 541 448.2 542.8 412.3C544.9 375.3 544.9 264.5 542.8 227.5zM495 452C487.2 471.6 472.1 486.7 452.4 494.6C422.9 506.3 352.9 503.6 320.3 503.6C287.7 503.6 217.6 506.2 188.2 494.6C168.6 486.8 153.5 471.7 145.6 452C133.9 422.5 136.6 352.5 136.6 319.9C136.6 287.3 134 217.2 145.6 187.8C153.4 168.2 168.5 153.1 188.2 145.2C217.7 133.5 287.7 136.2 320.3 136.2C352.9 136.2 423 133.6 452.4 145.2C472 153 487.1 168.1 495 187.8C506.7 217.3 504 287.3 504 319.9C504 352.5 506.7 422.6 495 452z" /></svg>
export const LinkedInIcon = (p: IconProps) => <svg viewBox="0 0 640 640" aria-hidden="true" focusable="false" {...p}><path fill="currentColor" d="M512 96L127.9 96C110.3 96 96 110.5 96 128.3L96 511.7C96 529.5 110.3 544 127.9 544L512 544C529.6 544 544 529.5 544 511.7L544 128.3C544 110.5 529.6 96 512 96zM231.4 480L165 480L165 266.2L231.5 266.2L231.5 480L231.4 480zM198.2 160C219.5 160 236.7 177.2 236.7 198.5C236.7 219.8 219.5 237 198.2 237C176.9 237 159.7 219.8 159.7 198.5C159.7 177.2 176.9 160 198.2 160zM480.3 480L413.9 480L413.9 376C413.9 351.2 413.4 319.3 379.4 319.3C344.8 319.3 339.5 346.3 339.5 374.2L339.5 480L273.1 480L273.1 266.2L336.8 266.2L336.8 295.4L337.7 295.4C346.6 278.6 368.3 260.9 400.6 260.9C467.8 260.9 480.3 305.2 480.3 362.8L480.3 480z" /></svg>
