import { popIn, riseChars } from "../fx";
import { $, $$ } from "./dom";
import type { SlideBuilder } from "./types";

// One step: the line lands in the middle, then the channels pop up around it.
export const tech: SlideBuilder = ({ tl, root, rest }) => {
  tl.from($(root, ".tech__kicker"), { autoAlpha: 0, duration: 0.2 });
  riseChars(tl, $(root, ".tech__title"), "<", {
    duration: 0.55,
    stagger: 0.012,
  });
  popIn(tl, $$(root, ".tech__ch"), ">-0.1", { amount: 0.6 });
  rest();
};
