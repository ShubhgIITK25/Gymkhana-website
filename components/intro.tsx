import Image from "next/image";
import { InlineScript } from "@/components/inline-script";
import { Wordmark } from "@/components/wordmark";

/**
 * Each new visit to the home page: a two-second opening (the spiral turns in, the name writes itself),
 * then the screen opens from the centre onto the home page. All motion is CSS (app/intro.css).
 * The inline script runs before the first paint, so there is no flash. It plays once per tab: again after the
 * site is closed and reopened, but not on reload or on coming back to the home page.
 * Add ?intro to the address to watch it again.
 */
const script = `(function () {
  var el = document.getElementById("intro");
  if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var replay = /[?&]intro\\b/.test(location.search);
  if (!replay && location.hash) return;
  try {
    if (!replay && sessionStorage.getItem("gymkhana-intro")) return;
    sessionStorage.setItem("gymkhana-intro", "1");
  } catch (e) { return; }
  function done() {
    el.removeAttribute("data-play");
    removeEventListener("keydown", done);
  }
  el.setAttribute("data-play", "");
  addEventListener("keydown", done);
  el.addEventListener("pointerdown", done);
  el.addEventListener("animationend", function (event) { if (event.animationName === "intro-open") done(); });
})();`;

export function Intro() {
  return <>
    <div id="intro" className="intro" aria-hidden="true" suppressHydrationWarning>
      <Image className="intro-logo" src="/content/images/brand/gymkhana.png" alt="" width={320} height={320} priority />
      <Wordmark className="intro-word" />
    </div>
    <InlineScript html={script} />
  </>;
}
