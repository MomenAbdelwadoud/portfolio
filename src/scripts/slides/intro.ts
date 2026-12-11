import { blurWords, riseChars, staggerIn } from "../fx";
import { $, $$ } from "./dom";
import type { SlideBuilder } from "./types";

const out = { yPercent: -30, autoAlpha: 0, duration: 0.35, ease: "power2.in" };

export const intro: SlideBuilder = ({ tl, root, rest }) => {
  const [l1, l2, l3] = [".intro-a__l1", ".intro-a__l2", ".intro-a__l3"].map((s) => $(root, s));

  riseChars(tl, l1, ">", { duration: 0.6, stagger: 0.025 });
  rest();

  tl.to(l1, out);
  blurWords(tl, l2, ">-0.1", { stagger: 0.05 });
  rest();

  // Tabs open one after another, taking their time; past a dozen the strip runs out of room
  // and they squash until they're unreadable.
  tl.to(l2, out);
  blurWords(tl, l3, ">-0.1", { stagger: 0.05 });
  staggerIn(
    tl,
    $$(root, ".intro-a__tab"),
    { autoAlpha: 0, maxWidth: 0, paddingLeft: 0, paddingRight: 0 },
    { autoAlpha: 1, maxWidth: 240, paddingLeft: 10, paddingRight: 10, duration: 0.25, ease: "steps(3)", stagger: 0.16 },
    "<0.3",
  );
  rest();

  // The stack drops in from the bottom layer up, then the gaps close.
  const stack = $(root, ".intro-a__stack");
  tl.to(l3, out);
  tl.to($(root, ".intro-a__tabs"), { autoAlpha: 0.25, duration: 0.3 }, "<");
  riseChars(tl, $(root, ".intro-a__l4"), ">-0.1", { duration: 0.5, stagger: 0.015 });
  staggerIn(
    tl,
    $$(root, ".intro-a__slab").reverse(),
    { yPercent: -400, autoAlpha: 0 },
    { yPercent: 0, autoAlpha: 1, duration: 0.4, ease: "bounce.out", stagger: 0.18 },
    "<0.1",
  );
  tl.fromTo(stack, { rowGap: 14 }, { rowGap: 0, duration: 0.2, ease: "power3.in" });
  blurWords(tl, $(root, ".intro-a__l5"), "<0.05", { stagger: 0.05 });
  rest();
};
