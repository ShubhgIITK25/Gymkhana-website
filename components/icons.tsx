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
export const SearchIcon = (p: IconProps) => <svg {...base} {...p}><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>;
export const PinIcon = (p: IconProps) => <svg {...base} {...p}><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.4" /></svg>;
export const ClockIcon = (p: IconProps) => <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
export const MailIcon = (p: IconProps) => <svg {...base} {...p}><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" /><path d="M4 7.5l8 6 8-6" /></svg>;
export const BookIcon = (p: IconProps) => <svg {...base} {...p}><path d="M5 4.5h8.5a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3V4.5Z" /><path d="M16.5 8H19v12h-2.5M8 16.5h8.5" /></svg>;
export const ChatIcon = (p: IconProps) => <svg {...base} {...p}><path d="M20 12a7.5 7.5 0 0 1-11 6.6L4 20l1.4-4.6A7.5 7.5 0 1 1 20 12Z" /></svg>;
export const LifebuoyIcon = (p: IconProps) => <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.6" /><path d="M5.6 5.6l3.8 3.8M14.6 14.6l3.8 3.8M18.4 5.6l-3.8 3.8M9.4 14.6l-3.8 3.8" /></svg>;
export const UsersIcon = (p: IconProps) => <svg {...base} {...p}><circle cx="9" cy="9" r="3.2" /><path d="M3 19c.5-3.2 2.9-5 6-5s5.5 1.8 6 5M16 6.2a3.2 3.2 0 0 1 0 5.6M18 14.4c1.6.7 2.7 2.2 3 4.6" /></svg>;
export const FlipIcon = (p: IconProps) => <svg {...base} {...p}><path d="M5 9.5A7.5 7.5 0 0 1 18.6 8M19 4v4.5h-4.5M19 14.5A7.5 7.5 0 0 1 5.4 16M5 20v-4.5h4.5" /></svg>;
export const DownloadIcon = (p: IconProps) => <svg {...base} {...p}><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" /></svg>;
export const ChevronDownIcon = (p: IconProps) => <svg {...base} strokeWidth={2.4} {...p}><path d="m6 9 6 6 6-6" /></svg>;
export const ChevronLeftIcon = (p: IconProps) => <svg {...base} strokeWidth={2} {...p}><path d="m15 18-6-6 6-6" /></svg>;
export const ChevronRightIcon = (p: IconProps) => <svg {...base} strokeWidth={2} {...p}><path d="m9 18 6-6-6-6" /></svg>;
export const CloseIcon = (p: IconProps) => <svg {...base} strokeWidth={2} {...p}><path d="M18 6 6 18M6 6l12 12" /></svg>;
export const MenuIcon = (p: IconProps) => <svg {...base} strokeWidth={2.2} {...p}><path d="M4 6.5h16M4 12h16M4 17.5h16" /></svg>;
export const InstagramIcon = (p: IconProps) => <svg {...base} strokeWidth={1.9} {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" /><circle cx="12" cy="12" r="4" /><circle cx="16.8" cy="7.2" r=".6" fill="currentColor" /></svg>;
export const LinkedInIcon = (p: IconProps) => <svg {...base} strokeWidth={1.9} {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="2.5" /><path d="M8 10.5V16M8 7.8v.1M11.8 16v-5.5M11.8 13.2c0-3.2 4.4-3.4 4.4-.2v3" /></svg>;
