import type gsap from "gsap";
import { prime } from "./fx";

type Tl = gsap.core.Timeline;
/** Builds the transition onto `tl` and returns the time at which the next chapter owns the screen. */
export type Transition = (
  tl: Tl,
  from: HTMLElement,
  fromRoot: HTMLElement,
  to: HTMLElement,
) => number;

const fxRoot = () => document.getElementById("fx")!;

/**
 * A layer of cells in the next chapter's colour. Transitions never overlap, so every one with the
 * same grid shares a single layer (a phone-sized grid is ~500 cells; one per transition added up
 * to thousands of elements). The colour is set on the timeline when the transition starts.
 */
const layers = new Map<string, { el: HTMLElement; items: HTMLElement[] }>();
function cells(tl: Tl, cols: number, rows: number, color: string) {
  const key = `${cols}x${rows}`;
  let layer = layers.get(key);
  if (!layer) {
    const el = document.createElement("div");
    el.className = "fx";
    el.style.gridTemplate = `repeat(${rows}, 1fr) / repeat(${cols}, 1fr)`;
    for (let i = 0; i < cols * rows; i++)
      el.appendChild(document.createElement("i"));
    fxRoot().appendChild(el);
    const items = [...el.children] as HTMLElement[];
    prime(items);
    layer = { el, items };
    layers.set(key, layer);
  }
  tl.set(layer.el, { autoAlpha: 1, "--fx": `var(--c-${color})` });
  return layer;
}

const swap = (tl: Tl, from: HTMLElement, to: HTMLElement) => {
  tl.set(from, { autoAlpha: 0 });
  tl.set(to, { autoAlpha: 1 });
  return tl.duration();
};

/** Pixel dissolve: random squares cover the screen, then fall away to reveal the next chapter. */
const blocks: Transition = (tl, from, _root, to) => {
  const cols = 16;
  const rows = Math.max(6, Math.round((cols * innerHeight) / innerWidth));
  const { el, items } = cells(tl, cols, rows, to.dataset.color!);
  tl.fromTo(
    items,
    { scale: 0 },
    {
      scale: 1,
      duration: 0.12,
      ease: "steps(3)",
      stagger: { amount: 0.6, from: "random", grid: [rows, cols] },
    },
  );
  const owned = swap(tl, from, to);
  tl.to(items, {
    scale: 0,
    duration: 0.12,
    ease: "steps(3)",
    stagger: { amount: 0.6, from: "random" },
  });
  tl.set(el, { autoAlpha: 0 });
  return owned;
};

/** Diagonal pixel sweep: squares fill from the top-left corner and clear towards the bottom-right. */
const sweep: Transition = (tl, from, _root, to) => {
  const cols = 18;
  const rows = Math.max(6, Math.round((cols * innerHeight) / innerWidth));
  const { el, items } = cells(tl, cols, rows, to.dataset.color!);
  tl.fromTo(
    items,
    { scale: 0 },
    {
      scale: 1,
      duration: 0.15,
      ease: "steps(3)",
      stagger: { amount: 0.7, from: "start", grid: [rows, cols] },
    },
  );
  const owned = swap(tl, from, to);
  tl.to(items, {
    scale: 0,
    duration: 0.15,
    ease: "steps(3)",
    stagger: { amount: 0.7, from: "start", grid: [rows, cols] },
  });
  tl.set(el, { autoAlpha: 0 });
  return owned;
};

/** Vertical shutters drop in from the top and lift out through the bottom. */
const shutter: Transition = (tl, from, _root, to) => {
  const { el, items } = cells(tl, 8, 1, to.dataset.color!);
  tl.fromTo(
    items,
    { scaleY: 0, transformOrigin: "50% 0%" },
    { scaleY: 1, duration: 0.45, ease: "power3.in", stagger: 0.05 },
  );
  const owned = swap(tl, from, to);
  tl.to(items, {
    scaleY: 0,
    transformOrigin: "50% 100%",
    duration: 0.45,
    ease: "power3.out",
    stagger: 0.05,
  });
  tl.set(el, { autoAlpha: 0 });
  return owned;
};

/**
 * Zoom into a word: the [data-zoom] word is already painted in the next chapter's colour,
 * it blows up past the screen while the next chapter opens as a circle from its centre.
 */
const zoom: Transition = (tl, from, root, to) => {
  const word = root.querySelector<HTMLElement>("[data-zoom]");
  if (!word) return blocks(tl, from, root, to);
  word.style.color = `var(--c-${to.dataset.color})`;
  // Inline words can't scale; anything already laid out as a box keeps its display.
  if (getComputedStyle(word).display === "inline")
    word.style.display = "inline-block";

  const centre = () => {
    const r = word.getBoundingClientRect();
    return `${r.left + r.width / 2}px ${r.top + r.height / 2}px`;
  };
  const radius = () => Math.hypot(innerWidth, innerHeight);

  const t0 = tl.duration();
  tl.to(
    word,
    { scale: 32, transformOrigin: "50% 50%", duration: 1, ease: "power3.in" },
    t0,
  );
  tl.set(
    to,
    { autoAlpha: 1, clipPath: () => `circle(0px at ${centre()})` },
    t0 + 0.55,
  );
  tl.to(
    to,
    {
      clipPath: () => `circle(${radius()}px at ${centre()})`,
      duration: 0.6,
      ease: "power2.in",
    },
    t0 + 0.55,
  );
  tl.set(from, { autoAlpha: 0 });
  tl.set(to, { clipPath: "none" });
  return tl.duration() - 0.15;
};

/** Plain push upwards, for when the content should do the talking. */
const push: Transition = (tl, from, _root, to) => {
  const t0 = tl.duration();
  tl.to(from, { yPercent: -100, duration: 1, ease: "power2.inOut" }, t0);
  // set + to (not fromTo): rewinding past a set restores the hidden state, a fromTo would stay shown.
  tl.set(to, { autoAlpha: 1, yPercent: 100 }, t0);
  tl.to(to, { yPercent: 0, duration: 1, ease: "power2.inOut" }, t0);
  tl.set(from, { autoAlpha: 0, yPercent: 0 });
  return tl.duration() - 0.5;
};

/** Quick crossfade, for a short hand-off between two chapters. */
const fade: Transition = (tl, from, _root, to) => {
  const t0 = tl.duration();
  tl.to(from, { autoAlpha: 0, duration: 0.3, ease: "power1.in" }, t0);
  tl.set(to, { autoAlpha: 0 }, t0);
  tl.to(to, { autoAlpha: 1, duration: 0.3, ease: "power1.out" }, t0 + 0.15);
  return tl.duration();
};

export const transitions: Record<string, Transition> = {
  blocks,
  sweep,
  shutter,
  zoom,
  push,
  fade,
};
