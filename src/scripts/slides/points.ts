import { blurWords, popIn, riseChars } from "../fx";
import { $, $$ } from "./dom";
import type { SlideBuilder } from "./types";

// Step 1: the icon pops, the word rises, the first line arrives.
// Every further line, and the watch link, is a step of its own.
export const point: SlideBuilder = ({ tl, root, rest }) => {
  const [first, ...more] = $$(root, ".point__line");
  popIn(tl, [$(root, ".point__icon")], ">", { amount: 0 });
  tl.from($(root, ".point__count"), { autoAlpha: 0, duration: 0.2 }, "<");
  riseChars(tl, $(root, ".point__text"), "<0.1", { duration: 0.6, stagger: 0.035 });
  blurWords(tl, first, ">-0.25", { stagger: 0.035 });
  rest();

  more.forEach((line) => {
    blurWords(tl, line, ">", { stagger: 0.04 });
    rest();
  });
  const watch = root.querySelector<HTMLElement>(".point__watch");
  if (watch) {
    tl.fromTo(
      watch,
      { autoAlpha: 0, y: 16, scale: 0.9 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.3, ease: "back.out(2)" },
    );
    rest();
  }
};
