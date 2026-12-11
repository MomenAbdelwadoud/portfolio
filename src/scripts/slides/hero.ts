import gsap from "gsap";
import { popIn, riseChars, typeChars } from "../fx";
import type { SlideBuilder } from "./types";

const $ = (root: Element, sel: string) => root.querySelector<HTMLElement>(sel)!;
const $$ = (root: Element, sel: string) => [
  ...root.querySelectorAll<HTMLElement>(sel),
];

// Everything plays on load; the first scroll goes straight into the zoom.
export const hero: SlideBuilder = ({ enter, root, rest }) => {
  enter.from($(root, ".hero-a__hello"), { autoAlpha: 0, y: 10, duration: 0.3 });
  riseChars(enter, $(root, ".hero-a__name"), "<0.1", {
    duration: 0.8,
    stagger: 0.035,
  });
  popIn(enter, $$(root, ".scatter > .pos"), "<0.35", { amount: 0.7 });

  // "I build software." types itself; the caret only shows up once typing starts.
  // Split per part so the [data-zoom] wrapper survives for the exit transition.
  const caret = $(root, ".hero-a__line .caret");
  gsap.set(caret, { autoAlpha: 0 });
  enter.set(caret, { autoAlpha: 1 }, "<0.2");
  typeChars(enter, $$(root, ".hero-a__type"), "<", { stagger: 0.045 });
  rest();
};
