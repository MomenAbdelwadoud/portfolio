import { buildSite } from "./engine";
import { builders } from "./slides";
import { runSplash } from "./splash";
import { setupNav } from "./nav";
import { setupCat } from "./cat";
import { setupFavicon } from "./favicon";
import { setupWork } from "./work";

async function main() {
  // SplitText measures glyphs, so wait for the real fonts.
  await document.fonts.ready;

  const site = await buildSite(builders);
  document.documentElement.classList.add("is-ready");
  setupNav(site);
  setupCat(site);
  setupFavicon(site);
  setupWork();
  // Dev-only handle for headless layout checks.
  if (import.meta.env.DEV) (window as any).__site = site;

  if (document.documentElement.classList.contains("show-splash")) {
    site.enabled = false;
    // The hero starts arriving while the splash is still leaving.
    await runSplash(() => site.intro.play());
    site.enabled = true;
  } else site.intro.play();
}

main();
