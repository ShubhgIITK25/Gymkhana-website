import Image from "next/image";
import { InlineScript } from "@/components/inline-script";

/**
 * The opening: the hand-lettered logo fades in on white, then blurs away onto the home page. All motion is CSS
 * (app/home-page.css). The inline script runs before the first paint, so there is no flash. It plays once per tab;
 * add ?intro to the address to watch it again.
 */
const script = `(function () {
  var el = document.getElementById("splash");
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
  el.addEventListener("animationend", function (event) { if (event.target === el) done(); });
})();`;

export function HomeSplash() {
  return <>
    <div id="splash" className="splash" aria-hidden="true" suppressHydrationWarning>
      <Image src="/content/images/brand/lettered.webp" alt="" width={800} height={800} sizes="340px" priority />
    </div>
    <InlineScript html={script} />
  </>;
}
