import { buildSite } from "./engine";
import { builders } from "./slides";
import { runSplash } from "./splash";
import { setupNav } from "./nav";
import { setupCat } from "./cat";
import { setupFavicon } from "./favicon";
import { setupCursor } from "./cursor";
import { setupWork } from "./work";

/** Same breakpoint as the phone layouts in the slide CSS. */
const PHONE = "(max-width: 720px)";
const RESUME_KEY = "resume-chapter";

async function main() {
  // SplitText measures glyphs, so wait for the real fonts.
  await document.fonts.ready;

  const site = await buildSite(builders);
  document.documentElement.classList.add("is-ready");
  setupNav(site);
  setupCat(site);
  setupFavicon(site);
  setupCursor(site);
  setupWork();
  // Dev-only handle for headless layout checks.
  if (import.meta.env.DEV) (window as any).__site = site;

  // The timeline bakes in phone-or-desktop motion (fan vs column, distances), so crossing the
  // breakpoint (a rotated phone, a resized window) rebuilds the page on the same chapter.
  let current = "";
  site.onChapter((c) => (current = c.id));
  matchMedia(PHONE).addEventListener("change", () => {
    try {
      sessionStorage.setItem(RESUME_KEY, current);
    } catch {}
    location.reload();
  });
  let resume: string | null = null;
  try {
    resume = sessionStorage.getItem(RESUME_KEY);
    sessionStorage.removeItem(RESUME_KEY);
  } catch {}

  if (resume && resume !== "hero") {
    document.documentElement.classList.remove("show-splash");
    site.intro.progress(1);
    site.goToChapter(resume);
  } else if (document.documentElement.classList.contains("show-splash")) {
    site.enabled = false;
    // The hero starts arriving while the splash is still leaving.
    await runSplash(() => site.intro.play());
    site.enabled = true;
  } else site.intro.play();
}

main();
