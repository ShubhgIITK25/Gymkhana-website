/* eslint-disable @next/next/no-img-element -- the markup is kept exactly as it is in usf_homepage.html */
"use client";

import Form from "next/form";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { asset } from "@/lib/original-assets";
import { startMenu } from "@/lib/original-scripts";
import { whileMounted } from "@/lib/while-mounted";

/**
 * The menu, converted by script from usf_homepage.html, including the changes that file's own script makes as it loads.
 * lib/original-scripts.js opens and closes it, so React must not re-render it: keep state out of this component.
 */
export function OriginalHeader() {
  const header = useRef<HTMLElement>(null);
  useEffect(() => whileMounted(signal => startMenu(header.current, signal)), []);
  return <header ref={header} className="header--overlay">
<div className="header--overlay-inner">
<div className="header__inner container">
<div className="header__name grid-row-start-2-lg"><h2 className="header__title"><Link href="/" className="header__global-logo-link header__global-logo-link--main"><img className="header__global-logo" src={asset("logo.webp")} alt="Students' Gymkhana, IIT Kanpur" width={999} height={250} /></Link></h2></div>
<nav className="mobile-drawer"><button type="button" className="mobile-drawer__open-button" data-a11y-dialog-show="mobile-dialog" aria-label="Open main navigation"><span className="menu-icon u-icon"><svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11H9V13H3z" /><path d="M3 6H10V8H3z" /><path d="M3 16H12V18H3z" /><path d="m20,10.5c0-2.48-2.02-4.5-4.5-4.5s-4.5,2.02-4.5,4.5,2.02,4.5,4.5,4.5c.88,0,1.69-.26,2.39-.7l2.41,2.41,1.41-1.41-2.41-2.41c.44-.69.7-1.51.7-2.39Zm-7,0c0-1.38,1.12-2.5,2.5-2.5s2.5,1.12,2.5,2.5-1.12,2.5-2.5,2.5-2.5-1.12-2.5-2.5Z" /></svg></span></button><div className="mobile-drawer__content" data-a11y-dialog="mobile-dialog" aria-label="Main Navigation" aria-hidden="true" aria-modal="true" tabIndex={-1} role="dialog">
<div role="document">
<div className="mobile-drawer__header">
<div className="header__global-name">
<h2 className="header__title"><Link href="/" className="header__global-logo-link header__global-logo-link--main"><img className="header__global-logo" src={asset("logo.webp")} alt="Students' Gymkhana, IIT Kanpur" width={999} height={250} /></Link></h2>
</div>
<button className="mobile-drawer__close-button" type="button" aria-label="Close main navigation" data-a11y-dialog-hide=""><span className="menu-icon u-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path fill="currentColor" d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" /></svg></span></button></div>
<ul className="mobile-drawer__nav" role="list">
<li className="mobile-drawer__nav-list-item">
<Link href="/about" id="mobile-nav-about" className="mobile-drawer__nav-link"><span className="mobile-drawer__link-text"><span>About</span></span></Link>
</li>
<li className="mobile-drawer__nav-list-item">
<button id="mobile-governance-button" type="button" className="mobile-drawer__nav-link collapsible-button js-collapsible-button-collapsed" aria-expanded="false" aria-controls="mobile-governance-content"><span className="mobile-drawer__link-text"><span>Governance</span><span className="dropdown-icon u-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path fill="currentColor" d="M297.4 438.6C309.9 451.1 330.2 451.1 342.7 438.6L502.7 278.6C515.2 266.1 515.2 245.8 502.7 233.3C490.2 220.9 469.9 220.9 457.4 233.4L320 370.7L182.6 233.4C170.1 220.9 149.8 220.9 137.6 233.3C124.8 245.8 124.8 266.1 137.6 278.6L297.4 438.6Z" /></svg></span></span></button>
<div id="mobile-governance-content" className="mobile-drawer__nav-menu collapsible-content js-collapsible-content-collapsed" aria-labelledby="mobile-governance-button" aria-hidden="true">
<div className="container"><h3 className="header__nav-heading"><span>Governance</span></h3>
<ul role="list">
<li><Link href="/senate">Students&apos; Senate</Link></li>
<li><Link href="/cosha">CoSHA</Link></li>
<li><Link href="/presidents-office">President&apos;s Office</Link></li>
<li><Link href="/office-bearers">Leadership</Link></li>
<li><Link href="/administration">Administration</Link></li>
<li><a href="https://www.eciitk.com/" target="_blank" rel="noopener noreferrer">Elections</a></li>
</ul>
</div>
</div>
</li>
<li className="mobile-drawer__nav-list-item">
<button id="mobile-councils-clubs-button" type="button" className="mobile-drawer__nav-link collapsible-button js-collapsible-button-collapsed" aria-expanded="false" aria-controls="mobile-councils-clubs-content"><span className="mobile-drawer__link-text"><span>Councils &amp; Clubs</span><span className="dropdown-icon u-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path fill="currentColor" d="M297.4 438.6C309.9 451.1 330.2 451.1 342.7 438.6L502.7 278.6C515.2 266.1 515.2 245.8 502.7 233.3C490.2 220.9 469.9 220.9 457.4 233.4L320 370.7L182.6 233.4C170.1 220.9 149.8 220.9 137.6 233.3C124.8 245.8 124.8 266.1 137.6 278.6L297.4 438.6Z" /></svg></span></span></button>
<div id="mobile-councils-clubs-content" className="mobile-drawer__nav-menu collapsible-content js-collapsible-content-collapsed" aria-labelledby="mobile-councils-clubs-button" aria-hidden="true">
<div className="container"><h3 className="header__nav-heading"><span>Councils &amp; Clubs</span></h3>
<ul role="list">
<li><Link href="/councils">Councils</Link></li>
<li><Link href="/cells">Cells</Link></li>
<li><Link href="/clubs">Clubs Directory</Link></li>
</ul>
</div>
</div>
</li>
<li className="mobile-drawer__nav-list-item">
<button id="mobile-campus-life-button" type="button" className="mobile-drawer__nav-link collapsible-button js-collapsible-button-collapsed" aria-expanded="false" aria-controls="mobile-campus-life-content"><span className="mobile-drawer__link-text"><span>Campus Life</span><span className="dropdown-icon u-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path fill="currentColor" d="M297.4 438.6C309.9 451.1 330.2 451.1 342.7 438.6L502.7 278.6C515.2 266.1 515.2 245.8 502.7 233.3C490.2 220.9 469.9 220.9 457.4 233.4L320 370.7L182.6 233.4C170.1 220.9 149.8 220.9 137.6 233.3C124.8 245.8 124.8 266.1 137.6 278.6L297.4 438.6Z" /></svg></span></span></button>
<div id="mobile-campus-life-content" className="mobile-drawer__nav-menu collapsible-content js-collapsible-content-collapsed" aria-labelledby="mobile-campus-life-button" aria-hidden="true">
<div className="container"><h3 className="header__nav-heading"><span>Campus Life</span></h3>
<ul role="list">
<li><Link href="/events">Events</Link></li>
<li><Link href="/fests">Fests &amp; Flagships</Link></li>
<li><Link href="/initiatives">Key Works &amp; Initiatives</Link></li>
<li><Link href="/hall-of-fame">Hall of Fame</Link></li>
<li><Link href="/guide">Student Guide</Link></li>
<li><Link href="/gallery">Gallery</Link></li>
</ul>
</div>
</div>
</li>
<li className="mobile-drawer__nav-list-item">
<button id="mobile-support-contact-button" type="button" className="mobile-drawer__nav-link collapsible-button js-collapsible-button-collapsed" aria-expanded="false" aria-controls="mobile-support-contact-content"><span className="mobile-drawer__link-text"><span>Support &amp; Contact</span><span className="dropdown-icon u-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path fill="currentColor" d="M297.4 438.6C309.9 451.1 330.2 451.1 342.7 438.6L502.7 278.6C515.2 266.1 515.2 245.8 502.7 233.3C490.2 220.9 469.9 220.9 457.4 233.4L320 370.7L182.6 233.4C170.1 220.9 149.8 220.9 137.6 233.3C124.8 245.8 124.8 266.1 137.6 278.6L297.4 438.6Z" /></svg></span></span></button>
<div id="mobile-support-contact-content" className="mobile-drawer__nav-menu collapsible-content js-collapsible-content-collapsed" aria-labelledby="mobile-support-contact-button" aria-hidden="true">
<div className="container"><h3 className="header__nav-heading"><span>Support &amp; Contact</span></h3>
<ul role="list">
<li><Link href="/grievances">Grievances &amp; Feedback</Link></li>
<li><Link href="/contact">Contact</Link></li>
</ul>
</div>
</div>
</li>
<li className="mobile-drawer__nav-list-item mobile-drawer__nav-list-item--search">
<button id="mobile-nav-search-button" type="button" className="mobile-drawer__nav-link search-button collapsible-button js-collapsible-button-collapsed" aria-expanded="false" aria-controls="mobile-nav-search-content">
<span className="mobile-drawer__link-text"><span>Search</span><span className="search-icon u-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path fill="currentColor" d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z" /></svg><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path fill="currentColor" d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" /></svg></span></span>
</button>
<div id="mobile-nav-search-content" className="mobile-drawer__nav-menu mobile-drawer__search-menu collapsible-content js-collapsible-content-collapsed" aria-labelledby="mobile-nav-search-button" aria-hidden="true">
<h3 className="mobile-drawer__search-heading">Search for anything</h3>
<Form className="search-form header__nav-search-form" action="/search" role="search">
<label className="u-hidden" htmlFor="mobile-nav-search-input">Search for anything</label>
<div className="header__nav-search-controls">
<input id="mobile-nav-search-input" type="search" name="q" maxLength={256} placeholder="What are you looking for?" autoComplete="off" />
<button className="header__nav-search-submit" type="submit" aria-label="Search">
<span className="search-icon u-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path fill="currentColor" d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z" /></svg></span>
</button>
</div>
</Form>
<div className="header__nav-search-popular">
<h4>Popular search terms:</h4>
<ul role="list">
<li><Link href="/search?q=Clubs%20Directory">Clubs Directory</Link></li>
<li><Link href="/search?q=Student%20Guide">Student Guide</Link></li>
<li><Link href="/search?q=Students%27%20Senate">Students&apos; Senate</Link></li>
<li><Link href="/search?q=Leadership">Leadership</Link></li>
<li><Link href="/search?q=Fests%20%26%20Flagships">Fests &amp; Flagships</Link></li>
<li><Link href="/search?q=Grievances%20%26%20Feedback">Grievances &amp; Feedback</Link></li>
</ul>
</div>
</div>
</li>
</ul>
</div>
</div>
</nav>
<nav className="header__nav">
<ul className="header__nav-list header__nav-list--6" role="list">
<li className="header__nav-list-item">
<Link href="/about" id="desktop-nav-about" className="header__nav-link"><span className="header__nav-link-text"><span>About</span></span></Link>
</li>
<li className="header__nav-list-item">
<button id="desktop-governance-button" type="button" className="header__nav-link collapsible-button js-collapsible-button-collapsed" aria-expanded="false" aria-controls="desktop-governance-content"><span className="header__nav-link-text"><span>Governance</span><span className="dropdown-icon u-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path fill="currentColor" d="M297.4 438.6C309.9 451.1 330.2 451.1 342.7 438.6L502.7 278.6C515.2 266.1 515.2 245.8 502.7 233.3C490.2 220.9 469.9 220.9 457.4 233.4L320 370.7L182.6 233.4C170.1 220.9 149.8 220.9 137.6 233.3C124.8 245.8 124.8 266.1 137.6 278.6L297.4 438.6Z" /></svg></span></span></button>
<div id="desktop-governance-content" className="header__nav-menu collapsible-content js-collapsible-content-collapsed" aria-labelledby="desktop-governance-button" aria-hidden="true">
<div className="container"><h3 className="header__nav-heading"><span>Governance</span></h3>
<ul role="list">
<li><Link href="/senate">Students&apos; Senate</Link></li>
<li><Link href="/cosha">CoSHA</Link></li>
<li><Link href="/presidents-office">President&apos;s Office</Link></li>
<li><Link href="/office-bearers">Leadership</Link></li>
<li><Link href="/administration">Administration</Link></li>
<li><a href="https://www.eciitk.com/" target="_blank" rel="noopener noreferrer">Elections</a></li>
</ul>
</div>
</div>
</li>
<li className="header__nav-list-item">
<button id="desktop-councils-clubs-button" type="button" className="header__nav-link collapsible-button js-collapsible-button-collapsed" aria-expanded="false" aria-controls="desktop-councils-clubs-content"><span className="header__nav-link-text"><span>Councils &amp; Clubs</span><span className="dropdown-icon u-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path fill="currentColor" d="M297.4 438.6C309.9 451.1 330.2 451.1 342.7 438.6L502.7 278.6C515.2 266.1 515.2 245.8 502.7 233.3C490.2 220.9 469.9 220.9 457.4 233.4L320 370.7L182.6 233.4C170.1 220.9 149.8 220.9 137.6 233.3C124.8 245.8 124.8 266.1 137.6 278.6L297.4 438.6Z" /></svg></span></span></button>
<div id="desktop-councils-clubs-content" className="header__nav-menu collapsible-content js-collapsible-content-collapsed" aria-labelledby="desktop-councils-clubs-button" aria-hidden="true">
<div className="container"><h3 className="header__nav-heading"><span>Councils &amp; Clubs</span></h3>
<ul role="list">
<li><Link href="/councils">Councils</Link></li>
<li><Link href="/cells">Cells</Link></li>
<li><Link href="/clubs">Clubs Directory</Link></li>
</ul>
</div>
</div>
</li>
<li className="header__nav-list-item">
<button id="desktop-campus-life-button" type="button" className="header__nav-link collapsible-button js-collapsible-button-collapsed" aria-expanded="false" aria-controls="desktop-campus-life-content"><span className="header__nav-link-text"><span>Campus Life</span><span className="dropdown-icon u-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path fill="currentColor" d="M297.4 438.6C309.9 451.1 330.2 451.1 342.7 438.6L502.7 278.6C515.2 266.1 515.2 245.8 502.7 233.3C490.2 220.9 469.9 220.9 457.4 233.4L320 370.7L182.6 233.4C170.1 220.9 149.8 220.9 137.6 233.3C124.8 245.8 124.8 266.1 137.6 278.6L297.4 438.6Z" /></svg></span></span></button>
<div id="desktop-campus-life-content" className="header__nav-menu collapsible-content js-collapsible-content-collapsed" aria-labelledby="desktop-campus-life-button" aria-hidden="true">
<div className="container"><h3 className="header__nav-heading"><span>Campus Life</span></h3>
<ul role="list">
<li><Link href="/events">Events</Link></li>
<li><Link href="/fests">Fests &amp; Flagships</Link></li>
<li><Link href="/initiatives">Key Works &amp; Initiatives</Link></li>
<li><Link href="/hall-of-fame">Hall of Fame</Link></li>
<li><Link href="/guide">Student Guide</Link></li>
<li><Link href="/gallery">Gallery</Link></li>
</ul>
</div>
</div>
</li>
<li className="header__nav-list-item">
<button id="desktop-support-contact-button" type="button" className="header__nav-link collapsible-button js-collapsible-button-collapsed" aria-expanded="false" aria-controls="desktop-support-contact-content"><span className="header__nav-link-text"><span>Support &amp; Contact</span><span className="dropdown-icon u-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path fill="currentColor" d="M297.4 438.6C309.9 451.1 330.2 451.1 342.7 438.6L502.7 278.6C515.2 266.1 515.2 245.8 502.7 233.3C490.2 220.9 469.9 220.9 457.4 233.4L320 370.7L182.6 233.4C170.1 220.9 149.8 220.9 137.6 233.3C124.8 245.8 124.8 266.1 137.6 278.6L297.4 438.6Z" /></svg></span></span></button>
<div id="desktop-support-contact-content" className="header__nav-menu collapsible-content js-collapsible-content-collapsed" aria-labelledby="desktop-support-contact-button" aria-hidden="true">
<div className="container"><h3 className="header__nav-heading"><span>Support &amp; Contact</span></h3>
<ul role="list">
<li><Link href="/grievances">Grievances &amp; Feedback</Link></li>
<li><Link href="/contact">Contact</Link></li>
</ul>
</div>
</div>
</li>
<li className="header__nav-list-item header__nav-list-item--search">
<button id="desktop-nav-search-button" type="button" className="header__nav-link search-button collapsible-button js-collapsible-button-collapsed" aria-expanded="false" aria-controls="desktop-nav-search-content">
<span className="header__nav-link-text"><span className="search-icon u-icon"><span className="u-hidden">Search</span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path fill="currentColor" d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z" /></svg><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path fill="currentColor" d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" /></svg></span></span>
</button>
<div id="desktop-nav-search-content" className="header__nav-menu header__nav-menu--search collapsible-content js-collapsible-content-collapsed" aria-labelledby="desktop-nav-search-button" aria-hidden="true">
<div className="container">
<h3 className="header__nav-heading"><span>Search for anything</span></h3>
<Form className="search-form header__nav-search-form" action="/search" role="search">
<label className="u-hidden" htmlFor="desktop-nav-search-input">Search for anything</label>
<div className="header__nav-search-controls">
<input id="desktop-nav-search-input" type="search" name="q" maxLength={256} placeholder="What are you looking for?" autoComplete="off" />
<button className="header__nav-search-submit" type="submit" aria-label="Search">
<span className="search-icon u-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path fill="currentColor" d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z" /></svg></span>
</button>
</div>
</Form>
<div className="header__nav-search-popular">
<h4>Popular search terms:</h4>
<ul role="list">
<li><Link href="/search?q=Clubs%20Directory">Clubs Directory</Link></li>
<li><Link href="/search?q=Student%20Guide">Student Guide</Link></li>
<li><Link href="/search?q=Students%27%20Senate">Students&apos; Senate</Link></li>
<li><Link href="/search?q=Leadership">Leadership</Link></li>
<li><Link href="/search?q=Fests%20%26%20Flagships">Fests &amp; Flagships</Link></li>
<li><Link href="/search?q=Grievances%20%26%20Feedback">Grievances &amp; Feedback</Link></li>
</ul>
</div>
</div>
</div>
</li>
</ul>
</nav></div>
</div>
</header>;
}

/** The menu on its own, for every page except the home page. */
export function SiteHeader() {
  return <div className="original"><OriginalHeader /></div>;
}
