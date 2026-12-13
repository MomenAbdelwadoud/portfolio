import type { Chapter, Site } from "./engine";

/**
 * Pixel cursors in the current chapter's colour, drawn by the browser (CSS `cursor: url()`),
 * so they never lag. X is the outline, . the fill; both get a one-pixel ink shadow down-right,
 * like the site's hard box-shadows. Drawn at 2px a pixel, about 16-24px across.
 */
const ARROW = [
  "X",
  "XX",
  "X.X",
  "X..X",
  "X...X",
  "X....X",
  "X.....X",
  "X...XXX",
  "X.X.X",
  "XX X.X",
  "    X.X",
  "     X",
];

const HAND = [
  "   XX",
  "  X..X",
  "  X..XXX",
  "  X..X..XX",
  "XXX..X..X.X",
  "X.X.......X",
  "X.........X",
  " X........X",
  "  X......X",
  "   X.....X",
  "   XXXXXXX",
];

/** Open hand, over the cat. */
const GRAB = [
  "  X X X X",
  " X.X.X.X.X",
  " X.X.X.X.X",
  "XX.X.X.X.X",
  "X........X",
  "X........X",
  " X.......X",
  "  X.....X",
  "  XXXXXXX",
];

/** Closed fist, while carrying it. */
const GRABBING = [
  "  XXXXXXX",
  " X.X.X.X.X",
  "XX.......X",
  "X........X",
  "X........X",
  " X.......X",
  "  X.....X",
  "  XXXXXXX",
];

/** One rect per run of `ch` in each row, shifted by `d` cells. */
function rects(rows: string[], match: (ch: string) => boolean, d = 0) {
  let out = "";
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      if (!match(row[x])) {
        x++;
        continue;
      }
      const start = x;
      while (x < row.length && match(row[x])) x++;
      out += `<rect x="${start + d}" y="${y + d}" width="${x - start}" height="1"/>`;
    }
  });
  return out;
}

function svg(rows: string[], fill: string, ink: string) {
  const w = Math.max(...rows.map((r) => r.length)) + 1;
  const h = rows.length + 1;
  const solid = (ch: string) => ch === "X" || ch === ".";
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 2}" height="${h * 2}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">` +
    `<g fill="${ink}">${rects(rows, solid, 1)}${rects(rows, (c) => c === "X")}</g>` +
    `<g fill="${fill}">${rects(rows, (c) => c === ".")}</g></svg>`
  );
}

const url = (s: string) => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;

export function setupCursor(site: Site) {
  const root = document.documentElement;
  let chapter: Chapter | null = null;

  const paint = () => {
    if (!chapter) return;
    const css = getComputedStyle(root);
    const v = (name: string) => css.getPropertyValue(name).trim();
    // Paper chapters take the accent, like the favicon's slash.
    const fill =
      chapter.color === "paper" ? v("--accent") : v(`--c-${chapter.color}`);
    const ink = v(`--c-${chapter.color}-ink`);
    if (!fill || !ink) return;
    const set = (
      name: string,
      rows: string[],
      hotspot: string,
      fallback: string,
    ) =>
      root.style.setProperty(
        name,
        `${url(svg(rows, fill, ink))} ${hotspot}, ${fallback}`,
      );
    set("--cur-arrow", ARROW, "1 1", "auto");
    set("--cur-hand", HAND, "7 1", "pointer");
    set("--cur-grab", GRAB, "10 8", "grab");
    set("--cur-grabbing", GRABBING, "10 8", "grabbing");
  };

  site.onChapter((c) => {
    chapter = c;
    paint();
  });
  // The light/dark toggle changes the palette without changing chapter.
  new MutationObserver(paint).observe(root, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
}
