import gsap from "gsap";
import { transitions } from "./transitions";
import type { SlideBuilder } from "./slides/types";

/*
 * Every slide is a fixed layer, and one paused timeline holds the whole site.
 * Rest points split it into steps. One scroll (wheel, swipe or key) plays the next step
 * at its own speed; how far you scroll doesn't scrub anything.
 */

/** A beat of stillness after each rest, so consecutive rests never share a time. */
const HOLD = 0.05;
/** Going back replays the step in reverse, faster. */
const REWIND_SPEED = 2.2;
/** Scrolling again in the same direction mid-step hurries it along. */
const HURRY_SPEED = 2.5;

export interface Rest {
  time: number;
  slide: string;
}
export interface Chapter {
  id: string;
  title: string;
  color: string;
  time: number;
}

export interface Site {
  tl: gsap.core.Timeline;
  /** Plays the first slide's opening step on load, outside the main timeline. */
  intro: gsap.core.Timeline;
  rests: Rest[];
  chapters: Chapter[];
  /** Off while something else owns the input (the splash). */
  enabled: boolean;
  step(dir: 1 | -1): void;
  goToChapter(id: string): void;
  onChapter(fn: (c: Chapter) => void): void;
}

/** Hands the main thread back to the browser (input, paint) between chunks of work. */
const yieldToMain = (): Promise<void> => {
  const s = (globalThis as { scheduler?: { yield?: () => Promise<void> } })
    .scheduler;
  return s?.yield ? s.yield() : new Promise((r) => setTimeout(r, 0));
};

/**
 * Builds the whole site timeline. It yields after every slide: built in one go it's one
 * long task (over a second on a slow phone) that blocks input and paint.
 */
export async function buildSite(
  builders: Record<string, SlideBuilder>,
): Promise<Site> {
  const stage = document.getElementById("stage")!;
  const slides = [...stage.querySelectorAll<HTMLElement>(":scope > .slide")];

  const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
  const intro = gsap.timeline({ paused: true });
  const rests: Rest[] = [];
  const chapters: Chapter[] = [];

  gsap.set(slides, { autoAlpha: 0 });
  gsap.set(slides[0], { autoAlpha: 1 });

  // A chapter "starts" when its transition hands it the screen (for the nav colour and title).
  let chapterStart = 0;
  for (const [i, slide] of slides.entries()) {
    if (i > 0) await yieldToMain();
    const id = slide.dataset.slide!;
    const root = slide.querySelector<HTMLElement>(":scope > .variant")!;
    chapters.push({
      id,
      title: slide.dataset.title ?? id,
      color: slide.dataset.color ?? "paper",
      time: chapterStart,
    });

    const rest = () => {
      rests.push({ time: tl.duration(), slide: id });
      tl.to({}, { duration: HOLD });
    };
    const build = builders[id];
    if (build) build({ tl, enter: i === 0 ? intro : tl, root, slide, rest });
    else rest();

    const next = slides[i + 1];
    if (next) {
      chapterStart = (
        transitions[root.dataset.out ?? "blocks"] ?? transitions.blocks
      )(tl, slide, root, next);
    }
  }

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Stepping ----
  let index = 0;
  let tween: gsap.core.Tween | null = null;
  let tweenDir = 0;

  const goToRest = (i: number, from?: number) => {
    i = gsap.utils.clamp(0, rests.length - 1, i);
    tween?.kill();
    tween = null;
    if (from !== undefined) tl.seek(from, false);
    const target = rests[i].time;
    const dir = Math.sign(target - tl.time());
    index = i;
    if (reduced || !dir) {
      tl.seek(target, false);
      return;
    }
    tweenDir = dir;
    tween = tl.tweenTo(target, {
      duration: Math.abs(target - tl.time()) / (dir > 0 ? 1 : REWIND_SPEED),
      ease: "none",
      onComplete: () => {
        tween = null;
      },
    });
  };

  /** Far jumps cut to the start of the target chapter and play only its own entrance. */
  const jumpTo = (i: number) => {
    if (i <= 0) return goToRest(0, 0);
    const ch = chapters.find((c) => c.id === rests[i].slide)!;
    goToRest(
      i,
      Math.abs(i - index) <= 1 ? undefined : Math.min(ch.time, rests[i].time),
    );
  };

  const step = (dir: 1 | -1) => {
    if (!site.enabled) return;
    // Mid-step: the same direction hurries it, the other direction turns it around.
    if (tween && dir === tweenDir) {
      tween.timeScale(HURRY_SPEED);
      return;
    }
    const now = tl.time();
    const next =
      dir > 0
        ? rests.findIndex((r) => r.time > now + 0.001)
        : rests.findLastIndex((r) => r.time < now - 0.001);
    if (next !== -1) goToRest(next);
  };

  // ---- Input: wheel ----
  // A trackpad flick fires a long tail of wheel events. A new step needs a pause in that stream,
  // or a clear acceleration well after the last step began.
  let lastWheel = 0;
  let lastAbs = 0;
  let lastFire = 0;
  // Dialogs, the index and the cat (which you can drag around) handle their own input.
  const owned = (t: EventTarget | null) =>
    !!(t as Element | null)?.closest?.("dialog, #index, [data-oneko-cat]");
  addEventListener(
    "wheel",
    (e) => {
      if (owned(e.target)) return;
      e.preventDefault();
      const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      const abs = Math.abs(d);
      const now = performance.now();
      const fresh =
        now - lastWheel > 180 ||
        (now - lastFire > 700 && abs > lastAbs * 1.6 && abs > 24);
      lastWheel = now;
      lastAbs = abs;
      if (!fresh || abs < 3) return;
      lastFire = now;
      step(d > 0 ? 1 : -1);
    },
    { passive: false },
  );

  // ---- Input: touch ----
  // Vertical swipes step like scrolling; a horizontal one does too (left = next), since the
  // timeline rail reads sideways.
  let touchY: number | null = null;
  let touchX = 0;
  addEventListener(
    "touchstart",
    (e) => {
      touchY = owned(e.target) ? null : e.touches[0].clientY;
      touchX = e.touches[0].clientX;
    },
    { passive: true },
  );
  addEventListener(
    "touchmove",
    (e) => {
      if (touchY !== null) e.preventDefault();
    },
    { passive: false },
  );
  addEventListener("touchend", (e) => {
    if (touchY === null) return;
    const dy = touchY - e.changedTouches[0].clientY;
    const dx = touchX - e.changedTouches[0].clientX;
    touchY = null;
    const d = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
    if (Math.abs(d) > 40) step(d > 0 ? 1 : -1);
  });

  // ---- Input: keyboard ----
  addEventListener("keydown", (e) => {
    const el = e.target as HTMLElement;
    if (el.closest("input, textarea, [contenteditable], dialog")) return;
    if (["ArrowDown", "PageDown", " "].includes(e.key) && !e.shiftKey) {
      e.preventDefault();
      step(1);
    } else if (
      ["ArrowUp", "PageUp"].includes(e.key) ||
      (e.key === " " && e.shiftKey)
    ) {
      e.preventDefault();
      step(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      jumpTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      jumpTo(rests.length - 1);
    }
  });

  // ---- Chapter changes (nav title, cat, etc.) ----
  const listeners: ((c: Chapter) => void)[] = [];
  let current = "";
  const check = () => {
    const t = tl.time();
    const c =
      [...chapters].reverse().find((ch) => ch.time <= t + 0.001) ?? chapters[0];
    if (c.id !== current) {
      current = c.id;
      listeners.forEach((fn) => fn(c));
    }
  };
  tl.eventCallback("onUpdate", check);

  const site: Site = {
    tl,
    intro,
    rests,
    chapters,
    enabled: true,
    step,
    goToChapter(id) {
      const i = rests.findIndex((x) => x.slide === id);
      if (i !== -1) jumpTo(i);
    },
    onChapter(fn) {
      listeners.push(fn);
      const c = chapters.find((ch) => ch.id === current);
      if (c) fn(c);
    },
  };

  check();
  return site;
}
