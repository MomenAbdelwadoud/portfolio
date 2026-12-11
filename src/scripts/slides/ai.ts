import { blurWords, riseChars, staggerIn, typeChars } from "../fx";
import { $, $$ } from "./dom";
import type { SlideBuilder } from "./types";

export const ai: SlideBuilder = ({ tl, root, rest }) => {
  const log = $(root, ".ai__log");
  const lines = $$(root, ".ai__log li");

  // The agent fills its log way faster than anyone could review it, then the claim lands
  // and "building" gets crossed out.
  staggerIn(
    tl,
    [$(root, ".ai__term")],
    { autoAlpha: 0, x: -40 },
    { autoAlpha: 1, x: 0, duration: 0.3 },
  );
  typeChars(tl, $(root, ".ai__prompt"), ">", { stagger: 0.03 });
  staggerIn(
    tl,
    lines,
    { autoAlpha: 0 },
    { autoAlpha: 1, duration: 0.001, stagger: 0.05 },
  );
  tl.to(
    log,
    {
      y: () => -(log.scrollHeight - log.parentElement!.clientHeight),
      duration: 0.4,
      ease: "none",
    },
    "<0.3",
  );
  riseChars(tl, $(root, ".ai__l1"), ">", { duration: 0.5, stagger: 0.02 });
  blurWords(tl, $(root, ".ai__l2"), ">-0.15", { stagger: 0.045 });
  staggerIn(
    tl,
    [$(root, ".ai__strike i")],
    { scaleX: 0 },
    { scaleX: 1, duration: 0.3, ease: "steps(6)" },
    ">0.1",
  );
  rest();

  // Split per part so the [data-zoom] wrapper survives for the exit transition.
  riseChars(tl, $(root, ".ai__so"), ">", { duration: 0.5, stagger: 0.02 });
  riseChars(tl, $(root, ".ai__matters"), "<0.3", {
    duration: 0.5,
    stagger: 0.03,
  });
  // The small print, a beat later.
  staggerIn(
    tl,
    [$(root, ".ai__fine")],
    { autoAlpha: 0, y: 8 },
    { autoAlpha: 1, y: 0, duration: 0.25 },
    ">0.35",
  );
  rest();
};
