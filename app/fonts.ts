import { Barlow_Condensed, Newsreader, Noto_Sans_Devanagari, Open_Sans } from "next/font/google";

// Next.js downloads these at build time and serves them with the site, so visitors make no request to Google.
const barlow = Barlow_Condensed({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-barlow" });
const openSans = Open_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-open-sans" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", preload: false });
/** Only for the motto in Devanagari on the home page. */
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: "400", variable: "--font-devanagari", preload: false });

export const fontVariables = [barlow, openSans, newsreader, devanagari].map(font => font.variable).join(" ");
