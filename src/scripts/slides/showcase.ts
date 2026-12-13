import gsap from "gsap";
import { staggerIn, typeChars } from "../fx";
import { $ } from "./dom";
import type { SlideBuilder } from "./types";

/** Distance that scrolls the whole list through its window. */
const rollDistance = (list: HTMLElement, win: HTMLElement) =>
  -(list.scrollHeight - win.clientHeight);

export const showcase: SlideBuilder = ({ tl, root, rest }) => {
  const list = $(root, ".show-b__list");
  const drop = $(root, ".show-b__drop");
  gsap.set($(root, ".show-b__a"), { autoAlpha: 0 });

  staggerIn(
    tl,
    [$(root, ".show-b__input")],
    { autoAlpha: 0, y: 30 },
    { autoAlpha: 1, y: 0, duration: 0.3 },
  );
  typeChars(tl, $(root, ".show-b__q"), ">", { stagger: 0.025 });

  // The suggestions open straight after the question, in the same step.
  staggerIn(
    tl,
    [drop],
    { scaleY: 0 },
    { scaleY: 1, duration: 0.25, ease: "steps(4)" },
  );
  tl.to(list, { y: () => rollDistance(list, drop), duration: 3, ease: "none" });
  rest();

  // Clear the query, type the answer, close the dropdown.
  tl.to(drop, { scaleY: 0, duration: 0.2, ease: "steps(4)" });
  // display:none, not just hidden: a wrapped question would keep the box two lines tall.
  tl.set($(root, ".show-b__q"), { autoAlpha: 0, display: "none" });
  tl.set($(root, ".show-b__a"), { autoAlpha: 1 });
  typeChars(tl, $(root, ".show-b__a"), ">", { stagger: 0.04 });
  // The search bar settles in the middle of the screen. Only `top` moves: animating a
  // transform here would make GSAP take over the CSS translate that centres the box.
  const input = $(root, ".show-b__input");
  tl.to(
    $(root, ".show-b__box"),
    { top: () => (innerHeight - input.offsetHeight) / 2, duration: 0.4, ease: "power2.inOut" },
    "<",
  );
  rest();
};
