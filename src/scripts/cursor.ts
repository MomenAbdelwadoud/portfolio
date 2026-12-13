import type { Chapter, Site } from "./engine";

/**
 * Pixel cursors in the current chapter's colour, drawn by the browser (CSS `cursor: url()`),
 * so they never lag. X is the outline, . the fill; both get a one-pixel ink shadow down-right,
 * like the site's hard box-shadows. Drawn at 2px a pixel, so each stays within 32x32.
 */
const ARROW = [
  "X",
  "XX",
  "X.X",
  "X..X",
  "X...X",
  "X....X",
  "X.....X",
  "X......X",
  "X....XXXX",
  "X.X..X",
  "XX X..X",
  "   X..X",
  "    X..X",
  "    X..X",
  "     XX",
];

const HAND = [
  "    XX",
  "   X..X",
  "   X..X",
  "   X..XXX",
  "   X..X..XXX",
  "   X..X..X..XX",
  "XX X..X..X..X.X",
  "X.XX..........X",
  "X..X..........X",
  " X............X",
  "  X...........X",
  "  X..........X",
  "   X.........X",
  "    X.......X",
  "    XXXXXXXXX",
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
    root.style.setProperty(
      "--cur-arrow",
      `${url(svg(ARROW, fill, ink))} 1 1, auto`,
    );
    root.style.setProperty(
      "--cur-hand",
      `${url(svg(HAND, fill, ink))} 9 1, pointer`,
    );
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
