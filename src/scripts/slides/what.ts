import { blurWords, riseChars, typeChars } from "../fx";
import type { SlideBuilder } from "./types";

const $ = (root: Element, sel: string) => root.querySelector<HTMLElement>(sel)!;

export const what: SlideBuilder = ({ tl, root, rest }) => {
  riseChars(tl, $(root, ".what-a__q"), ">", { duration: 0.6, stagger: 0.03 });
  rest();
  // The answer, then the commit line types itself in the same step.
  blurWords(tl, $(root, ".what-a__a"), ">", { stagger: 0.07 });
  typeChars(tl, $(root, ".what-a__commit"), ">0.2", { stagger: 0.02 });
  rest();
};
