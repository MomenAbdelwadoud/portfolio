export interface SlideCtx {
  /** The scroll-driven master timeline. */
  tl: gsap.core.Timeline;
  /** Where the opening step goes: the intro timeline for the first slide, otherwise `tl`. */
  enter: gsap.core.Timeline;
  /** The slide's content root (the .variant layer, which also carries data-out). */
  root: HTMLElement;
  slide: HTMLElement;
  /** Ends a step: one scroll plays everything up to here. */
  rest: () => void;
}

export type SlideBuilder = (ctx: SlideCtx) => void;
