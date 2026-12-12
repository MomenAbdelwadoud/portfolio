import { createOneko, type OnekoInstance } from "oneko/vanilla";
import type { Site } from "./engine";

const AWAKE_FOR = 14_000;

/**
 * A cat asleep in the hero's corner. Petting (click / Enter) wakes it; it chases the cursor
 * for a while, then walks back to its corner and goes back to sleep. It only exists on the hero.
 */
export function setupCat(site: Site) {
  // On touch screens there is no cursor to chase, so once it's awake the hint says how to lead it.
  const hint = document.querySelector<HTMLElement>("[data-cat-hint]");
  const asleepText = hint?.textContent ?? "";
  const setHint = (isAwake: boolean) => {
    if (hint && matchMedia("(pointer: coarse)").matches)
      hint.textContent = isAwake ? "(tap around, it follows you)" : asleepText;
  };
  const corner = () => ({ x: innerWidth - 48, y: innerHeight - 40 });
  let awake = false;
  let timer = 0;
  let cat: OnekoInstance | null = null;

  const goHome = async () => {
    if (!cat) return;
    awake = false;
    setHint(false);
    await cat.goTo(corner());
    cat?.update({ followCursor: false, idleThreshold: 1 });
  };

  const wake = () => {
    if (!cat || awake) return;
    awake = true;
    cat.update({ followCursor: true, idleThreshold: undefined });
    cat.follow();
    cat.say("mrrp?");
    setHint(true);
    clearTimeout(timer);
    timer = window.setTimeout(goHome, AWAKE_FOR);
  };

  const mount = () => {
    if (cat) return;
    cat = createOneko({
      initialPos: corner(),
      followCursor: false,
      sleepEnabled: true,
      idleThreshold: 1,
      bubbleEnabled: false,
      persistPosition: false,
      pettable: true,
      grabbable: true, // click-to-pet goes through the grab handlers; drag-and-toss comes free
      seasonal: false,
      // Orange, as requested by management. Passing the one sheet skips the 270 KB chunk of all 24 coats.
      spriteSrc: "/oneko-ginger.png",
      scale: 1.25,
      zIndex: 30,
      reducedMotion: "rest",
      onPet: wake,
    });
  };

  const unmount = () => {
    clearTimeout(timer);
    awake = false;
    setHint(false);
    cat?.destroy();
    cat = null;
  };

  site.onChapter((c) => (c.id === "hero" ? mount() : unmount()));
  addEventListener("resize", () => !awake && cat?.goTo(corner()));
}
