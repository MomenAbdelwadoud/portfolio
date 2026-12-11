import { popIn, riseChars } from "../fx";
import { $, $$ } from "./dom";
import type { SlideBuilder } from "./types";

// One step: the title rises, then the stickers slap on around it.
export const setup: SlideBuilder = ({ tl, root, rest }) => {
  tl.from($(root, ".setup-a__center .aside"), { autoAlpha: 0, duration: 0.2 });
  riseChars(tl, $(root, ".setup-a__title"), "<", {
    duration: 0.6,
    stagger: 0.03,
  });
  popIn(tl, $$(root, ".setup-a__tool"), ">-0.15", { amount: 0.7 });
  rest();
};
