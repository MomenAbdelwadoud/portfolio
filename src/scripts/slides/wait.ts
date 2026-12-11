import gsap from "gsap";
import { staggerIn } from "../fx";
import { $ } from "./dom";
import type { SlideBuilder } from "./types";

/** The finger wags on its own, scroll or not. */
const wag = (el: HTMLElement) =>
  gsap.to(el, {
    rotation: 14,
    duration: 0.18,
    ease: "steps(2)",
    yoyo: true,
    repeat: -1,
    repeatDelay: 0.5,
  });

export const wait: SlideBuilder = ({ tl, root, rest }) => {
  wag($(root, ".wait-a__finger"));
  const pop = { autoAlpha: 1, scale: 1, duration: 0.25, ease: "back.out(2.2)" };
  staggerIn(tl, [$(root, ".wait-a__m1")], { autoAlpha: 0, scale: 0.4 }, pop);
  tl.from($(root, ".wait-a__typing"), { autoAlpha: 0, duration: 0.15 }, "<");

  // One step, but let "someone is typing..." sit there for a moment first.
  staggerIn(tl, [$(root, ".wait-a__m2")], { autoAlpha: 0, scale: 0.4 }, pop, "+=0.9");
  tl.to($(root, ".wait-a__typing"), { autoAlpha: 0, duration: 0.1 }, "<");
  rest();
};
