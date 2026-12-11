import { blurWords, riseChars, staggerIn } from "../fx";
import { $, $$ } from "./dom";
import type { SlideBuilder } from "./types";

/** Phones get a tighter fan so the outer cards stay on screen. */
const phone = innerWidth <= 720 ? 0.6 : 1;

export const links: SlideBuilder = ({ tl, root, rest }) => {
  tl.from($(root, ".links-b__head .aside"), { autoAlpha: 0, duration: 0.2 });
  riseChars(tl, $(root, ".links-b__title"), "<", {
    duration: 0.55,
    stagger: 0.015,
  });
  blurWords(tl, $(root, ".links-b__sub"), ">-0.2");

  // The deck slides up as one stack, then fans out.
  const cards = $$(root, ".links-b__slot");
  staggerIn(
    tl,
    cards,
    { autoAlpha: 0, yPercent: 120 },
    {
      autoAlpha: 1,
      yPercent: 0,
      duration: 0.4,
      ease: "power3.out",
      stagger: 0.03,
    },
    ">0.1",
  );
  tl.fromTo(
    cards,
    { rotation: 0, x: 0 },
    {
      rotation: (_i: number, el: HTMLElement) =>
        parseFloat(el.style.getPropertyValue("--r")) * phone,
      x: (_i: number, el: HTMLElement) =>
        (parseFloat(el.style.getPropertyValue("--x")) / 100) * innerWidth * phone,
      duration: 0.5,
      ease: "back.out(1.4)",
    },
  );
  rest();
};
