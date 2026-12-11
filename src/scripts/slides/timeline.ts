import { riseChars, staggerIn } from "../fx";
import type { SlideBuilder } from "./types";

const $ = (root: Element, sel: string) => root.querySelector<HTMLElement>(sel)!;
const $$ = (root: Element, sel: string) => [
  ...root.querySelectorAll<HTMLElement>(sel),
];

const DIM = 0.28;

export const timeline: SlideBuilder = ({ tl, root, rest }) => {
  const track = $(root, ".tl-a__track");
  const stops = $$(root, ".tl-a__stop");

  tl.from($(root, ".tl-a__head .aside"), { autoAlpha: 0, duration: 0.2 });
  riseChars(tl, $(root, ".tl-a__title"), "<", {
    duration: 0.5,
    stagger: 0.025,
  });
  tl.from(
    $(root, ".tl-a__rail"),
    { scaleX: 0, duration: 0.6, ease: "power2.inOut" },
    "<0.1",
  );
  tl.from(
    $(root, ".tl-a__marker"),
    { yPercent: -200, autoAlpha: 0, duration: 0.3, ease: "bounce.out" },
    ">-0.2",
  );
  staggerIn(
    tl,
    stops,
    { autoAlpha: 0, y: 40 },
    {
      autoAlpha: (i: number) => (i === 0 ? 1 : DIM),
      y: 0,
      duration: 0.4,
      ease: "power2.out",
      stagger: 0.1,
    },
    "<",
  );
  rest();

  // Each scroll slides the rail one stop to the left, under the marker. A percentage of the
  // track (n equal stops) stays exact; a pixel width measured once drifts if the layout changes.
  for (let i = 1; i < stops.length; i++) {
    tl.to(track, {
      xPercent: (-i * 100) / stops.length,
      duration: 0.8,
      ease: "power2.inOut",
    });
    tl.to(stops[i - 1], { opacity: DIM, duration: 0.4 }, "<");
    tl.to(stops[i], { opacity: 1, duration: 0.4 }, "<0.3");
    rest();
  }
};
