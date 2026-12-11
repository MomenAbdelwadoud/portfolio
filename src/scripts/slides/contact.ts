import { blurWords, riseChars, staggerIn } from "../fx";
import { $, $$ } from "./dom";
import type { SlideBuilder } from "./types";

// Once GSAP animates an element's transform it takes over its CSS translate/rotate too, so
// these tweens target children that have none: the photo's <img>, and the button row.
export const contact: SlideBuilder = ({ tl, root, rest }) => {
  staggerIn(
    tl,
    [$(root, ".contact-a__photo img")],
    { autoAlpha: 0, rotation: -14, y: 60 },
    { autoAlpha: 1, rotation: 0, y: 0, duration: 0.45, ease: "back.out(1.6)" },
  );
  tl.from($(root, ".contact-a__photo figcaption"), { autoAlpha: 0, duration: 0.2 }, ">-0.1");
  tl.from($(root, ".contact-a__copy .aside"), { autoAlpha: 0, duration: 0.2 }, "<");
  riseChars(tl, $(root, ".contact-a__title"), "<", { duration: 0.55, stagger: 0.025 });
  blurWords(tl, $(root, ".contact-a__line"), ">-0.2", { stagger: 0.04 });
  // The buttons lift on hover with CSS translate, so they only fade; the row does the moving.
  staggerIn(tl, [$(root, ".contact-actions")], { y: 20 }, { y: 0, duration: 0.4 }, ">-0.1");
  staggerIn(tl, $$(root, ".contact-btn"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, stagger: 0.07 }, "<");
  tl.from($(root, ".contact-foot"), { autoAlpha: 0, duration: 0.2 });
  rest();
};
