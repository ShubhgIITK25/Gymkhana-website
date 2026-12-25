/* eslint-disable @next/next/no-img-element -- the markup is kept exactly as it is in usf_homepage.html */
import Link from "next/link";
import { LinkSpan } from "@/components/original-link-span";
import { asset } from "@/lib/original-assets";

export type HomeEvent = { id: string; month: string; day: string; title: string; venue: string; date: string };
export type HomeInitiative = { id: string; owner: string; title: string; summary: string; image: string; alt: string };
type Props = {
  stats: readonly { value: string | number; label: readonly [string, string] }[]; events: readonly HomeEvent[]; initiatives: readonly HomeInitiative[];
  president: { name: string; role: string; note: string }; portrait: string | null;
};

const escapeHtml = (text: string) => text.replace(/[&<>"]/g, char => `&#${char.charCodeAt(0)};`);

/**
 * The home page's sections, converted by script from usf_homepage.html so that they stay identical to it. Only the facts
 * come from this site: the figures, events, initiatives and the president's name. Its movement is in lib/original-scripts.js.
 */
export function OriginalHome({ stats, events, initiatives, president, portrait }: Props) {
  return <div id="content" className="page" role="main">
<div id="hero" className="hero">
<div id="hero-content" className="hero__content container px-4">
<h1 className="hero__heading">{" "}Students&apos; Gymkhana{" "}<span className="hero__institution">IIT Kanpur</span>
</h1>
<div className="hero__divider" aria-hidden="true"><span className="hero__divider-mark"></span></div>
<p className="hero__motto">
<span className="hero__motto-static"><span lang="sa">तमसो मा ज्योतिर्गमय</span>{" "}<span lang="sa-Latn">Tamaso mā jyotirgamaya</span></span>{" "}<span className="hero__motto-output" aria-hidden="true"></span>
</p>
</div>
</div>
<div className="audience-gateway">
<ul className="stat-group" role="list" aria-label="Gymkhana at a glance">
{stats.map(({ value, label }) => <li key={label[0]} className="stat"><span className="stat__value">{value}</span><span className="stat__text">{label[0]}<br />{label[1]}</span></li>)}
</ul>
</div>
<div className="section section--white" id="test-1">
<div className="section__inner section__inner--small grid grid-col-12-sm align-ai-start-sm gap-5 gap-7-md container">
<div className="section__text grid-col-span-6-sm">
<h2 className="section__heading">Overview</h2>
<div className="section__description">
<p>Established in{" "}<strong>1962</strong>, the{" "}<strong>Students&apos; Gymkhana</strong>{" "}is the self-governing democratic student body of the Indian Institute of Technology Kanpur. Run by students, for students, it is the hub of{" "}<strong>extra-curricular, co-curricular, and student-welfare</strong>{" "}life on campus, spanning academics and career, science and technology, media and culture, and games and sports.</p>
<p>Functioning through the{" "}<strong>President&apos;s Office</strong>, the elected{" "}<strong>Students&apos; Senate</strong>{" "}and its{" "}<strong>Councils, and Cells</strong>, the Gymkhana is guided by its Constitution to foster{" "}<strong>equality of status, all-round development, and student welfare</strong>, carrying forward IIT Kanpur&apos;s motto,{" "}<strong>Tamaso Mā Jyotirgamaya</strong>{" "}(<em>&quot;From darkness, lead me to light&quot;</em>).</p>
</div>
<div className="section__cta">
<ul className="link-list link-list--inline chevrons-list chevrons-list_teal" role="list">
<li><Link href="/constitution">Read the Constitution</Link></li>
</ul>
</div>
</div>
<div className="section__media overview-photo card card__image grid-col-span-6-sm animate animate--slide-in">
<img className="section__media-image" src={asset("tower.jpg")} alt="P. K. Kelkar Library on the IIT Kanpur campus" loading="lazy" />
</div>
</div>
</div>
<div className="section section--usfgreen section--dark section--connected-lines-left section--top-desc-tint section--councils">
<div className="section__inner container">
<h2 className="section__heading">Councils</h2>
<ul className="councils-grid animate-group" role="list">
<li className="animate animate--stagger animate--slide-in">
<article className="council-card council-card--mnc">
<div className="council-card__visual">
<img className="council-card__bg" src={asset("MnC.jpg")} alt="A singer and guitarist performing outdoors" width={700} height={575} loading="lazy" />
<div className="council-card__scrim" aria-hidden="true"></div>
</div>
<div className="council-card__content">
<h3 className="council-card__heading">Media &amp; Cultural</h3>
<Link className="council-card__link" href="/mnc"><span className="council-card__link-text">Explore{" "}<strong className="council-card__link-label">MnC</strong></span></Link>
</div>
</article>
</li>
<li className="animate animate--stagger animate--slide-in">
<article className="council-card council-card--snt">
<div className="council-card__visual">
<img className="council-card__bg" src={asset("SnT.jpg")} alt="A group beside the IIT Kanpur Motorsports race car" width={835} height={1300} loading="lazy" />
<div className="council-card__scrim" aria-hidden="true"></div>
</div>
<div className="council-card__content">
<h3 className="council-card__heading">Science &amp; Technology</h3>
<Link className="council-card__link" href="/snt"><span className="council-card__link-text">Explore{" "}<strong className="council-card__link-label">SnT</strong></span></Link>
</div>
</article>
</li>
<li className="animate animate--stagger animate--slide-in">
<article className="council-card council-card--gns">
<div className="council-card__visual">
<img className="council-card__bg" src={asset("GnS.jpg")} alt="Players competing on an outdoor basketball court" width={700} height={575} loading="lazy" />
<div className="council-card__scrim" aria-hidden="true"></div>
</div>
<div className="council-card__content">
<h3 className="council-card__heading">Games &amp; Sports</h3>
<Link className="council-card__link" href="/gns"><span className="council-card__link-text">Explore{" "}<strong className="council-card__link-label">GnS</strong></span></Link>
</div>
</article>
</li>
<li className="animate animate--stagger animate--slide-in">
<article className="council-card council-card--anc-ug">
<div className="council-card__visual">
<img className="council-card__bg" src={asset("ANCUG.jpg")} alt="Four people reviewing papers around a table" width={3359} height={2116} loading="lazy" />
<div className="council-card__scrim" aria-hidden="true"></div>
</div>
<div className="council-card__content">
<h3 className="council-card__heading">Academics &amp; Career UG</h3>
<Link className="council-card__link" href="/anc"><span className="council-card__link-text">Explore{" "}<strong className="council-card__link-label">AnC UG</strong></span></Link>
</div>
</article>
</li>
<li className="animate animate--stagger animate--slide-in">
<article className="council-card council-card--anc-pg">
<div className="council-card__visual">
<img className="council-card__bg" src={asset("ANCPG.jpg")} alt="Researchers working with equipment in a laboratory" width={842} height={515} loading="lazy" />
<div className="council-card__scrim" aria-hidden="true"></div>
</div>
<div className="council-card__content">
<h3 className="council-card__heading">Academics &amp; Career PG</h3>
<Link className="council-card__link" href="/anc"><span className="council-card__link-text">Explore{" "}<strong className="council-card__link-label">AnC PG</strong></span></Link>
</div>
</article>
</li>
</ul>
</div>
</div>
<section className="section section--sand section--top-desc-solid section--bottom-desc-solid film-gallery" aria-label="Campus filmstrip">
<div className="film-gallery__inner">
<div id="film-gallery-reel" className="film-gallery__edge">
<div className="film-gallery__reel">
<div className="film-gallery__track">
<div className="film-gallery__frames">
<a className="film-gallery__frame" href={asset("Home.webp")}><img src={asset("Home.webp")} alt="Campus buildings and sculpture at IIT Kanpur" loading="lazy" /></a>{" "}<a className="film-gallery__frame" href={asset("MnC.jpg")}><img src={asset("MnC.jpg")} alt="A singer and guitarist performing outdoors" loading="lazy" /></a>{" "}<a className="film-gallery__frame" href={asset("SnT.jpg")}><img src={asset("SnT.jpg")} alt="An underwater robotics project" loading="lazy" /></a>{" "}<a className="film-gallery__frame" href={asset("GnS.jpg")}><img src={asset("GnS.jpg")} alt="A batter and wicketkeeper on a cricket pitch" loading="lazy" /></a>{" "}<a className="film-gallery__frame" href={asset("ANCUG.jpg")}><img src={asset("ANCUG.jpg")} alt="Students working together around a table" loading="lazy" /></a>{" "}<a className="film-gallery__frame" href={asset("ANCPG.jpg")}><img src={asset("ANCPG.jpg")} alt="A researcher working with laboratory equipment" loading="lazy" /></a>
</div>
</div>
</div>
</div>
</div>
<dialog className="film-gallery__viewer" aria-label="Campus photo gallery">
<button type="button" className="film-gallery__viewer-button film-gallery__viewer-close" aria-label="Close" data-autofocus="">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
</button>
<button type="button" className="film-gallery__viewer-button film-gallery__viewer-prev" data-film-step="-1" aria-label="Previous">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
</button>
<button type="button" className="film-gallery__viewer-button film-gallery__viewer-next" data-film-step="1" aria-label="Next">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
</button>
<div className="film-gallery__stage"><img className="film-gallery__photo" alt="" /></div>
<div className="film-gallery__thumbnails">
<div className="film-gallery__thumb-list" role="group" aria-label="Select photo"></div>
</div>
</dialog>
</section>
<section className="section section--white section--image section--image-contain-bl section--sac-tower" aria-labelledby="events-title">
<svg width={0} height={0} aria-hidden="true" className="events-panel__icons">
<symbol id="events-icon-location" viewBox="0 0 24 24">
<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
<circle cx="12" cy="10" r="2.5" />
</symbol>
<symbol id="events-icon-clock" viewBox="0 0 24 24">
<circle cx="12" cy="12" r="9" />
<path d="M12 7v5l3 2" />
</symbol>
</svg>
<div className="events-panel">
<div className="events-panel__photo"><span>Festival photo placeholder</span></div>
<div className="events-panel__main section--dark">
<div className="events-panel__header">
<h2 className="section__heading" id="events-title">Events</h2>
</div>
<ul className="events-panel__list">
{events.map(item => <li key={item.id} className="events-panel__event">
<span className="events-panel__date"><span className="events-panel__month">{item.month}</span>{" "}<span className="events-panel__day">{item.day}</span></span>
<div>
<h3 className="events-panel__name">{item.title}</h3>
<p className="events-panel__meta">
<span><svg aria-hidden="true"><use href="#events-icon-location" /></svg>{item.venue}</span>{" "}<span><svg aria-hidden="true"><use href="#events-icon-clock" /></svg>{item.date}</span>
</p>
</div>
</li>)}
</ul>
<div className="events-panel__footer">
<LinkSpan href="/events">More Events</LinkSpan>{" "}<span role="link" aria-disabled="true">Gymkhana Calendar</span>{" "}<span role="link" aria-disabled="true">Submit an Event</span>
</div>
</div>
</div>
</section>
<section className="section section--usfgreen section--dark section--gradient-left section--initiatives" aria-labelledby="initiatives-title">
<div className="initiatives__inner">
<div className="initiatives__header">
<h2 className="section__heading" id="initiatives-title">Recent Initiatives</h2>
<Link className="initiatives__all" href="/initiatives">All Initiatives{" "}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></Link>
</div>
<div className="initiatives__strip">
<ul className="initiatives__grid" id="initiatives-cards">
{initiatives.map(item => <li key={item.id} className="initiatives__card">
<div className="initiatives__image">
<img className="initiatives__photo" src={asset(item.image)} alt={item.alt} loading="lazy" />
</div>
<div className="initiatives__content">
<span className="initiatives__owner">{item.owner}</span>
<h3 className="initiatives__title" id={`initiative-${item.id}`}>{item.title}</h3>
<p className="initiatives__summary">{item.summary}</p>
</div>
<button className="initiatives__open" type="button" aria-haspopup="dialog" aria-labelledby={`initiative-${item.id}`}></button>
<template dangerouslySetInnerHTML={{ __html: `<p>${escapeHtml(item.summary)}</p>` }} />
</li>)}

</ul>
<div className="initiatives__controls">
<button className="initiatives__control" type="button" data-initiative-step="-1" aria-controls="initiatives-cards" aria-label="Scroll initiatives left" aria-disabled="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg></button>
<button className="initiatives__control" type="button" data-initiative-step="1" aria-controls="initiatives-cards" aria-label="Scroll initiatives right"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg></button>
</div>
</div>
<dialog className="initiatives__dialog" aria-labelledby="initiative-details-title">
<div className="initiatives__progress" aria-hidden="true"><span></span></div>
<button className="initiatives__close" type="button" aria-label="Close initiative details" data-autofocus=""><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="2" /></svg></button>
<div className="initiatives__scroll" tabIndex={0} role="region" aria-label="Initiative details">
<div className="initiatives__dialog-content">
<img alt="" />
<div className="initiatives__details">
<span className="initiatives__owner"></span>
<h2 className="initiatives__title" id="initiative-details-title"></h2>
<div className="initiatives__description"></div>
</div>
</div>
</div>
<div className="initiatives__fade" aria-hidden="true"></div>
</dialog>
</div>
</section>
<section className="section section--white section--image section--image-cover-cc life-iitk" aria-labelledby="life-iitk-title">
<div className="life-iitk__inner">
<div className="text-center">
<h2 className="section__heading" id="life-iitk-title">Life at IITK</h2>
</div>
<div className="life-iitk__stage">
<button className="life-iitk__arrow" type="button" data-step="-1" aria-label="Previous video"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg></button>
<button className="life-iitk__card" type="button" data-step="-1" aria-label="Previous video preview">
<img alt="" width={320} height={180} />
</button>
<button className="life-iitk__card life-iitk__card--center" type="button" aria-haspopup="dialog" aria-label="Open preview for video 1">
<img alt="" width={640} height={360} />
</button>
<button className="life-iitk__card" type="button" data-step="1" aria-label="Next video preview">
<img alt="" width={320} height={180} />
</button>
<button className="life-iitk__arrow" type="button" data-step="1" aria-label="Next video"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg></button>
</div>
<div className="life-iitk__dots" role="group" aria-label="Select a video">
<button className="life-iitk__dot" type="button" aria-label="Video 1" aria-current="true"></button>
<button className="life-iitk__dot" type="button" aria-label="Video 2"></button>
<button className="life-iitk__dot" type="button" aria-label="Video 3"></button>
<button className="life-iitk__dot" type="button" aria-label="Video 4"></button>
</div>
<div className="life-iitk__more"><a className="button" href="https://www.youtube.com/channel/UCIdajcgyfqnD9PwDnv_xqmg" target="_blank" rel="noopener noreferrer">Watch More Videos</a></div>
<span className="life-iitk__status" role="status"></span>
</div>
<dialog className="life-iitk__preview" aria-labelledby="life-iitk-preview-title">
<h3 className="life-iitk__status" id="life-iitk-preview-title"></h3>
<form className="life-iitk__topbar" method="dialog">
<button className="life-iitk__modal-btn" type="submit" aria-label="Close video" data-autofocus=""><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg></button>
</form>
<div className="life-iitk__frame">
<div className="life-iitk__player" hidden></div>
<img alt="" width={768} height={432} hidden />
</div>
<p role="status" hidden></p>
<div className="life-iitk__controls">
<button className="life-iitk__modal-btn" type="button" data-modal-step="-1" aria-label="Previous video preview"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg></button>
<button className="life-iitk__modal-btn" type="button" data-modal-step="1" aria-label="Next video preview"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg></button>
</div>
</dialog>
</section>
<section className="section section--white president" aria-labelledby="president-heading">
<div className="president__inner">
<div className="president__header">
<div>
<svg className="president__hatch" width={46} height={8} viewBox="0 0 46 8" fill="none" aria-hidden="true">
<path d="M1 7.5L5.5 0.5M7 7.5L11.5 0.5M13 7.5L17.5 0.5M19 7.5L23.5 0.5M25 7.5L29.5 0.5M31 7.5L35.5 0.5M37 7.5L41.5 0.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
</svg>
<h2 className="president__heading" id="president-heading">FROM THE PRESIDENT</h2>
</div>
<button className="president__trigger arrow-link" type="button" aria-haspopup="dialog" aria-controls="president-letter">
<span className="arrow-link__content">
<span className="arrow-link__text">Read full letter</span>{" "}<span className="arrow-link__icon u-icon">
<svg viewBox="0 0 640 640" aria-hidden="true">
<path fill="currentColor" d="M566.6 342.6C579.1 330.1 579.1 309.8 566.6 297.3L406.6 137.3C394.1 124.8 373.8 124.8 361.3 137.3C348.8 149.8 348.8 170.1 361.3 182.6L466.7 288L96 288C78.3 288 64 302.3 64 320C64 337.7 78.3 352 96 352L466.7 352L361.3 457.4C348.8 469.9 348.8 490.2 361.3 502.7C373.8 515.2 394.1 515.2 406.7 502.7L566.6 342.7z" />
</svg>
</span>
</span>
</button>
</div>
<article className="president__banner">
<svg className="president__watermark" viewBox="0 0 90 64" fill="currentColor" aria-hidden="true">
<path id="president-quotation" d="M29 0C20 8 16 15 16 23c0 5 3 8 8 10l8 4c6 3 8 7 8 12 0 9-8 15-17 15C9 64 0 54 0 40 0 23 9 10 20 0z" />
<use href="#president-quotation" x="49" />
</svg>
<div className="president__portrait">
<div className="president__portrait-frame">
{portrait && <img src={portrait} alt={president.name} loading="lazy" width={400} height={500} />}
<svg viewBox="0 0 400 480" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustrative portrait" {...{ hidden: Boolean(portrait) }}>
<defs>
<linearGradient id="president-portrait-gradient" x2="1" y2="1">
<stop stopColor="#e8dfc8" />
<stop offset="100%" stopColor="#c8ba99" />
</linearGradient>
</defs>
<rect width={400} height={480} fill="url(#president-portrait-gradient)" />
<path d="M40 480V190C40 105 110 55 200 55C290 55 360 105 360 190V480" fill="#ddd2b6" opacity=".55" />
<path d="M72 480C82 375 130 335 200 335C270 335 318 375 328 480H72Z" fill="#23312c" />
<path d="M168 338L200 395L232 338H168Z" fill="#f7f4ec" />
<rect x="176" y="278" width={48} height={68} rx="20" fill="#b88360" />
<ellipse cx="200" cy="218" rx="62" ry="74" fill="#c68e68" />
<path d="M138 205C138 152 164 132 202 132C242 132 264 156 262 204C252 178 230 168 200 168C168 168 148 180 138 205Z" fill="#1e1b18" />
</svg>
</div>
</div>
<div className="president__copy">
<span className="president__badge">FOR STUDENTS &amp; ALUMNI</span>
<blockquote className="president__quote">“The Gymkhana works best when every student knows where decisions are made and how to bring a new idea to the floor of the Senate.”</blockquote>
<svg className="president__signature" width={168} height={38} viewBox="0 0 168 38" fill="none" aria-hidden="true">
<path id="president-signature" d="M4 31C9 19 14 7 18 6C21 5 20 15 14 19C10 21 15 24 21 27C26 29 31 23 35 19C38 16 40 24 44 24C48 24 52 14 55 12C57 11 55 24 59 24C63 24 67 18 71 19C75 20 75 25 80 24C86 23 93 12 97 9C99 7 95 25 99 25C103 25 108 17 113 18C117 19 118 24 123 23C129 22 136 16 144 17C151 18 158 16 164 14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
</svg>
<div className="president__attribution">
<p className="president__name">{president.name}</p>
<p className="president__role">{president.role}</p>
</div>
</div>
</article>
</div>
<dialog className="president__letter" id="president-letter" aria-labelledby="president-letter-title">
<div className="president__letter-scroll" tabIndex={0} role="region" aria-label="Letter content">
<div className="president__letter-header">
<div>
<h3 className="president__letter-title" id="president-letter-title">Message from the President</h3>
<time className="president__letter-date">{president.note}</time>
</div>
<form method="dialog">
<button className="president__close" type="submit" aria-label="Close letter" data-autofocus="">
<svg width={20} height={20} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" /></svg>
</button>
</form>
</div>
<div className="president__letter-body">
<p className="president__salutation">Dear Students and Alumni,</p>
<p>Welcome to a new term at IIT Kanpur. To every incoming student stepping onto the campus for the first time, the Students&apos; Gymkhana is your home beyond the lecture halls—a space built by students, for students, where curiosity turns into craft across our four councils, technical teams, cultural societies, and sports arenas.</p>
<p>The Gymkhana works best when every student knows where decisions are made and how to bring a new idea to the floor of the Senate. Whether you want to propose a policy change, start a new hobby group, or simply understand how student resources are allocated, Senate sessions and council meetings remain open to you. Walk into New SAC, speak with your Senators, and hold us to the standards this campus deserves.</p>
<p>To our alumni across the world: the traditions of our halls, festivals, and clubs endure because of the foundation you laid. Our doors at New SAC are always open whenever you return to Kanpur—we look forward to welcoming you back to share your journeys, mentor student initiatives, and keep the spirit of the Gymkhana alive for the batches to come.</p>
<div className="president__signoff">
<p><em>Warm regards,</em></p>
<svg width={156} height={34} viewBox="0 0 168 38" fill="none" aria-hidden="true"><use href="#president-signature" /></svg>
<p className="president__name">{president.name}</p>
<p className="president__role">{president.role}</p>
</div>
</div>
</div>
<div className="president__letter-fade" aria-hidden="true"></div>
</dialog>
</section>
<div className="section section--evergreen section--dark section--top-desc-tint campus-puzzle">
<div className="section__inner grid grid-col-12-sm align-ai-center-sm gap-6 gap-7-sm container">
<div className="section__media grid-col-span-8-sm">
<div className="campus-puzzle__shell">
<div className="campus-puzzle__board" id="campus-puzzle-board" role="group" aria-label="Sliding photo puzzle" tabIndex={0}></div>
</div>
</div>
<div className="section__text grid-col-span-4-sm">
<h2 className="section__heading section__heading--puzzle">PIECE TOGETHER IITK</h2>
<div className="section__description">
<p>Think you know the campus? Put the pieces together to rediscover familiar sights of IIT Kanpur, and stay connected with everything happening here.</p>
</div>
<div className="campus-puzzle__controls" role="group" aria-label="Puzzle controls">
<div className="campus-puzzle__moves">Moves:{" "}<output aria-label="Moves">0</output></div>
<button type="button" data-puzzle-peek="" aria-controls="campus-puzzle-board" aria-pressed="false">Hold to Peek</button>
<button type="button" data-puzzle-shuffle="" aria-controls="campus-puzzle-board">Shuffle</button>
<button type="button" data-puzzle-next="" aria-controls="campus-puzzle-board">Next Photo</button>
</div>
<div className="campus-puzzle__status" role="status"></div>
<div className="section__cta">
<h3 className="campus-puzzle__social-heading">CONNECT WITH US</h3>
<ul className="link-list link-list--alt chevrons-list chevrons-list_apple" role="list">
<li>
<a href="https://www.instagram.com/studentsgymkhana_iitk/" target="_blank">Instagram</a>
</li>
<li>
<a href="https://www.linkedin.com/company/students-gymkhana-iit-kanpur/" target="_blank">LinkedIn</a>
</li>
</ul>
</div>
</div>
</div>
</div>
</div>;
}
