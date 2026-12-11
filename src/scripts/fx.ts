import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

type Tl = gsap.core.Timeline;
type Pos = gsap.Position;

/**
 * GSAP reads each target's computed transform the first time it touches it, then caches it.
 * Reading that forces a layout, and a set() writes right after, so setting N elements one by one
 * costs N full layouts. Reading them all first costs one. Call before any set()/fromTo() on a list.
 */
export function prime(els: ArrayLike<Element>) {
  for (const el of Array.from(els)) gsap.getProperty(el, "x");
}

/**
 * SplitText puts aria-label on the element it splits, which is only allowed on elements that can be
 * named (headings, links, buttons). Elsewhere the split pieces are hidden and a visually hidden copy
 * of the text is read instead.
 */
function split(el: Element | Element[], vars: SplitText.Vars) {
  const els = Array.isArray(el) ? el : [el];
  const nameable = els.every((e) => e.matches("h1,h2,h3,h4,h5,h6,a,button"));
  const text = nameable ? [] : els.map((e) => e.textContent ?? "");
  const s = SplitText.create(el, {
    ...vars,
    aria: nameable ? "auto" : "hidden",
  });
  els.forEach((e, i) => {
    if (nameable) return;
    const copy = document.createElement("span");
    copy.className = "sr-only";
    copy.textContent = text[i];
    e.prepend(copy);
  });
  prime(s.chars.length ? s.chars : s.words);
  return s;
}

/*
 * Every reveal sets its hidden state up front, then tweens *to* the visible state.
 * (A staggered from() inside a paused timeline only pre-renders its first target,
 * so later characters would flash visible before their turn.)
 */

/** Characters rise out of a per-word mask. */
export function riseChars(
  tl: Tl,
  el: Element,
  pos: Pos = ">",
  opts: { duration?: number; stagger?: number } = {},
) {
  const s = split(el, {
    type: "words,chars",
    mask: "words",
    wordsClass: "w",
  });
  gsap.set(s.chars, { yPercent: 115 });
  tl.to(
    s.chars,
    {
      yPercent: 0,
      duration: opts.duration ?? 0.6,
      stagger: opts.stagger ?? 0.035,
      ease: "power3.out",
    },
    pos,
  );
  return s;
}

/** Words fade up out of a soft blur, the way human-md reveals its lines. */
export function blurWords(
  tl: Tl,
  el: Element,
  pos: Pos = ">",
  opts: { duration?: number; stagger?: number } = {},
) {
  const s = split(el, { type: "words" });
  gsap.set(s.words, { autoAlpha: 0, y: 24, filter: "blur(10px)" });
  tl.to(
    s.words,
    {
      autoAlpha: 1,
      y: 0,
      filter: "blur(0px)",
      duration: opts.duration ?? 0.5,
      stagger: opts.stagger ?? 0.06,
      ease: "power2.out",
    },
    pos,
  );
  return s;
}

/** Typewriter: characters switch on one at a time, no easing (it's a terminal, not a ballet). */
export function typeChars(
  tl: Tl,
  el: Element | Element[],
  pos: Pos = ">",
  opts: { stagger?: number } = {},
) {
  // Words are split too, so a wrapped line breaks between words, never inside one.
  const s = split(el, { type: "words,chars" });
  gsap.set(s.chars, { autoAlpha: 0 });
  tl.to(
    s.chars,
    { autoAlpha: 1, duration: 0.001, stagger: opts.stagger ?? 0.03 },
    pos,
  );
  return s;
}

/** Icons pop in with a little overshoot, in a random order. */
export function popIn(
  tl: Tl,
  els: Element[],
  pos: Pos = ">",
  opts: { amount?: number } = {},
) {
  prime(els);
  gsap.set(els, { scale: 0, rotation: () => gsap.utils.random(-40, 40) });
  tl.to(
    els,
    {
      scale: 1,
      rotation: 0,
      duration: 0.45,
      ease: "back.out(2.2)",
      stagger: { amount: opts.amount ?? 0.6, from: "random" },
    },
    pos,
  );
}

/** Generic staggered entrance from a hidden state (for things that aren't text). */
export function staggerIn(
  tl: Tl,
  els: Element[],
  from: gsap.TweenVars,
  to: gsap.TweenVars,
  pos: Pos = ">",
) {
  prime(els);
  gsap.set(els, from);
  tl.to(els, to, pos);
}
