import { blurWords, riseChars, staggerIn } from "../fx";
import { $, $$ } from "./dom";
import type { SlideBuilder } from "./types";

export const goodat: SlideBuilder = ({ tl, root, rest }) => {
  riseChars(tl, $(root, ".good-a__l1"), ">", { duration: 0.55, stagger: 0.02 });
  rest();

  // The standard skills cloud appears... and gets blacked out like a classified file.
  const chips = $$(root, ".good-a__chip");
  staggerIn(
    tl,
    chips,
    { autoAlpha: 0, scale: 0.6 },
    {
      autoAlpha: 1,
      scale: 1,
      duration: 0.2,
      ease: "back.out(2)",
      stagger: { amount: 0.7, from: "random" },
    },
  );
  staggerIn(
    tl,
    $$(root, ".good-a__chip i"),
    { scaleX: 0 },
    {
      scaleX: 1,
      duration: 0.12,
      ease: "steps(4)",
      stagger: { amount: 0.8, from: "random" },
    },
    ">0.15",
  );
  blurWords(tl, $(root, ".good-a__l2"), "<0.3", { stagger: 0.04 });
  tl.fromTo($(root, ".good-a__ai"), { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 0.25 }, ">0.4");
  rest();
};
