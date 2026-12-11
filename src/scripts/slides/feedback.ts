import { riseChars, staggerIn } from "../fx";
import type { SlideBuilder } from "./types";

const $ = (root: Element, sel: string) => root.querySelector<HTMLElement>(sel)!;
const $$ = (root: Element, sel: string) => [
  ...root.querySelectorAll<HTMLElement>(sel),
];

export const feedback: SlideBuilder = ({ tl, root, rest }) => {
  const title = $(root, ".fb-a__title");
  // One step: the title rises, steps aside, and the notes slap down fast, one after another.
  riseChars(tl, title, ">", { duration: 0.6, stagger: 0.025 });
  tl.to(
    title,
    { top: innerWidth <= 720 ? "17%" : "15%", scale: 0.55, duration: 0.4, ease: "power2.inOut" },
    "+=0.35",
  );
  staggerIn(
    tl,
    $$(root, ".fb-a__note"),
    { autoAlpha: 0, scale: 1.6 },
    {
      autoAlpha: 1,
      scale: 1,
      duration: 0.18,
      ease: "power4.in",
      stagger: 0.14,
    },
    "<0.2",
  );
  rest();
};
