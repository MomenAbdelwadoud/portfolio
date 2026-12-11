import gsap from "gsap";

const GLYPHS = "!<>-_/[]{}=+*^?#01";

/** Scrambles "welcome" into place, then lifts the cover. `onReveal` fires as the lift starts. */
export function runSplash(onReveal: () => void): Promise<void> {
  const splash = document.querySelector<HTMLElement>(".splash")!;
  const word = splash.querySelector<HTMLElement>(".splash__word")!;
  const final = word.textContent!;
  const state = { p: 0 };
  const tl = gsap.timeline({ paused: true });

  tl.to(state, {
    p: 1,
    duration: 0.55,
    ease: "none",
    onUpdate: () => {
      const settled = Math.floor(state.p * final.length);
      word.textContent = [...final]
        .map((ch, i) =>
          i < settled ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        )
        .join("");
    },
    onComplete: () => (word.textContent = final),
  });
  tl.call(onReveal, [], "+=0.08");
  tl.to(splash, { yPercent: -100, duration: 0.38, ease: "power3.in" }, "<");

  return new Promise((resolve) => {
    tl.eventCallback("onComplete", () => {
      document.documentElement.classList.remove("show-splash");
      try {
        sessionStorage.setItem("splash-seen", "1");
      } catch {}
      resolve();
    });
    // Review aid: ?splashAt=0.3 freezes the splash at that second.
    const at = import.meta.env.DEV
      ? new URLSearchParams(location.search).get("splashAt")
      : null;
    if (at) tl.pause(parseFloat(at));
    else tl.play();
  });
}
