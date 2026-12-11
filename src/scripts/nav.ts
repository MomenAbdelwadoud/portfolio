import type { Site } from "./engine";

export function setupNav(site: Site) {
  const root = document.documentElement;
  const nav = document.querySelector<HTMLElement>(".nav")!;
  const chapter = nav.querySelector<HTMLElement>("[data-chapter]")!;
  const themeBtn = nav.querySelector<HTMLButtonElement>("[data-theme-toggle]")!;
  const indexBtn = nav.querySelector<HTMLButtonElement>("[data-index-toggle]")!;
  const index = document.getElementById("index")!;
  const list = index.querySelector("[data-index-list]")!;

  // ---- theme ----
  // The lit icon is pure CSS (it follows html[data-theme]); this keeps the state readable.
  const paintThemeBtn = () =>
    themeBtn.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
  paintThemeBtn();
  themeBtn.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = next;
      paintThemeBtn();
    };
    try {
      localStorage.setItem("theme", next);
    } catch {}
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => unknown;
    };
    if (
      doc.startViewTransition &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      doc.startViewTransition(apply);
    else apply();
  });

  // ---- index ----
  site.chapters.forEach((c) => {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = c.title;
    b.dataset.id = c.id;
    b.addEventListener("click", () => {
      close();
      site.goToChapter(c.id);
    });
    li.appendChild(b);
    list.appendChild(li);
  });
  const close = () => {
    index.hidden = true;
    indexBtn.setAttribute("aria-expanded", "false");
  };
  indexBtn.addEventListener("click", () => {
    index.hidden = !index.hidden;
    indexBtn.setAttribute("aria-expanded", String(!index.hidden));
  });
  addEventListener("keydown", (e) => e.key === "Escape" && close());
  addEventListener("click", (e) => {
    if (
      !index.hidden &&
      !(e.target as Element).closest("#index, [data-index-toggle]")
    )
      close();
  });

  nav.querySelector("[data-home]")!.addEventListener("click", (e) => {
    e.preventDefault();
    site.goToChapter("hero");
  });

  // ---- follow the current chapter ----
  site.onChapter((c) => {
    chapter.textContent =
      c.id === "hero"
        ? ""
        : `${String(site.chapters.indexOf(c) + 1).padStart(2, "0")} — ${c.title}`;
    nav.style.setProperty("--nav-ink", `var(--c-${c.color}-ink)`);
    list
      .querySelectorAll("button")
      .forEach((b) =>
        b.setAttribute("aria-current", String(b.dataset.id === c.id)),
      );
  });
}
