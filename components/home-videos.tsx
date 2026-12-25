"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "@/components/icons";

type Video = { youtube: string; title: string; poster: string };

/** YouTube's own still, or a campus photograph if it cannot be reached. */
function Still({ video, direction }: { video: Video; direction: number }) {
  const [failed, setFailed] = useState(false);
  const motion = direction === 0 ? undefined : direction > 0 ? "next" : "previous";
  if (failed) return <Image src={video.poster} alt="" width={1280} height={720} sizes="(max-width: 768px) 80vw, 45vw" />;
  // eslint-disable-next-line @next/next/no-img-element -- the still is on YouTube's server, so Next cannot resize it
  return <img src={`https://i.ytimg.com/vi/${video.youtube}/hq720.jpg`} alt="" width={1280} height={720} loading="lazy" data-motion={motion} onError={() => setFailed(true)} />;
}

/** Three stills with the middle one in focus. It plays in a panel, from YouTube's no-cookie address, only when asked. */
export function HomeVideos({ videos, more }: { videos: readonly Video[]; more: string }) {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(0);
  const [playing, setPlaying] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const at = (index: number) => (index + videos.length) % videos.length;
  const select = (index: number) => {
    setDirection(Math.sign(index - active));
    setActive(at(index));
  };
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    select(active + (event.key === "ArrowLeft" ? -1 : 1));
  };
  const current = videos[active];

  return <section className="section life-iitk" aria-labelledby="life-iitk-title" onKeyDown={onKeyDown}>
    <Image className="life-iitk__backdrop" src="/content/images/home/life-at-iitk.webp" alt="" fill sizes="100vw" />
    <div className="life-iitk__inner">
      <h2 className="section__heading section__heading--center" id="life-iitk-title">Life at IITK</h2>
      <div className="life-iitk__stage">
        <button className="life-iitk__arrow" type="button" aria-label="Previous video" onClick={() => select(active - 1)}><ChevronLeftIcon /></button>
        {[-1, 0, 1].map(offset => {
          const video = videos[at(active + offset)];
          return offset === 0
            ? <button key={offset} className="life-iitk__card life-iitk__card--center" type="button" aria-haspopup="dialog" aria-label={`Play video: ${video.title}`} onClick={() => { setPlaying(true); dialog.current?.showModal(); }}><Still key={video.youtube} video={video} direction={direction} /></button>
            : <button key={offset} className="life-iitk__card" type="button" aria-label={`Show video: ${video.title}`} onClick={() => select(active + offset)}><Still key={video.youtube} video={video} direction={direction} /></button>;
        })}
        <button className="life-iitk__arrow" type="button" aria-label="Next video" onClick={() => select(active + 1)}><ChevronRightIcon /></button>
      </div>
      <p className="life-iitk__title" role="status">{current.title}</p>
      <div className="life-iitk__dots" role="group" aria-label="Choose a video">{videos.map((video, index) => <button key={video.youtube} className="life-iitk__dot" type="button" aria-label={video.title} aria-current={index === active || undefined} onClick={() => select(index)} />)}</div>
      <div className="life-iitk__more"><a className="button" href={more} rel="noopener noreferrer">Watch More Videos<span className="sr-only"> (opens another site)</span></a></div>
    </div>
    <dialog ref={dialog} className="life-iitk__preview" aria-label={current.title} onClose={() => setPlaying(false)} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="life-iitk__topbar"><button className="life-iitk__modal-btn" type="button" aria-label="Close video" onClick={() => dialog.current?.close()}><CloseIcon /></button></div>
      <div className="life-iitk__frame">{playing && <iframe key={current.youtube} src={`https://www.youtube-nocookie.com/embed/${current.youtube}?autoplay=1&rel=0`} title={current.title} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />}</div>
      <p>{current.title}</p>
      <div className="life-iitk__controls">
        <button className="life-iitk__modal-btn" type="button" aria-label="Previous video" onClick={() => select(active - 1)}><ChevronLeftIcon /></button>
        <button className="life-iitk__modal-btn" type="button" aria-label="Next video" onClick={() => select(active + 1)}><ChevronRightIcon /></button>
      </div>
    </dialog>
  </section>;
}
