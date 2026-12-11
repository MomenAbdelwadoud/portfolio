import { blurWords, riseChars, staggerIn } from "../fx";
import { $, $$ } from "./dom";
import type { SlideBuilder } from "./types";

/** Phones stack the cards in a column (see Links.astro) instead of fanning them. */
const phone = () => innerWidth <= 720;

export const links: SlideBuilder = ({ tl, root, rest }) => {
  tl.from($(root, ".links-b__head .aside"), { autoAlpha: 0, duration: 0.2 });
  riseChars(tl, $(root, ".links-b__title"), "<", {
    duration: 0.55,
    stagger: 0.015,
  });
  blurWords(tl, $(root, ".links-b__sub"), ">-0.2");

  const cards = $$(root, ".links-b__slot");
  if (phone()) {
    // The column deals in from the side, each card a little crooked.
    staggerIn(
      tl,
      cards,
      { autoAlpha: 0, x: 80, rotation: 0 },
      {
        autoAlpha: 1,
        x: 0,
        rotation: (i: number) => (i % 2 ? 1.5 : -1.5),
        duration: 0.35,
        ease: "back.out(1.6)",
        stagger: 0.1,
      },
      ">0.1",
    );
  } else {
    // The deck slides up as one stack, then fans out.
    staggerIn(
      tl,
      cards,
      { autoAlpha: 0, yPercent: 120 },
      { autoAlpha: 1, yPercent: 0, duration: 0.4, ease: "power3.out", stagger: 0.03 },
      ">0.1",
    );
    tl.fromTo(
      cards,
      { rotation: 0, x: 0 },
      {
        rotation: (_i: number, el: HTMLElement) => parseFloat(el.style.getPropertyValue("--r")),
        x: (_i: number, el: HTMLElement) => (parseFloat(el.style.getPropertyValue("--x")) / 100) * innerWidth,
        duration: 0.5,
        ease: "back.out(1.4)",
      },
    );
  }
  rest();
};
