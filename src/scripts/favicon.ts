import type { Site } from "./engine";

/**
 * The favicon's "/" takes the current chapter's colour (paper chapters keep the accent).
 * Same glyph as public/favicon.svg; the brackets still follow the browser's light/dark scheme.
 */
const BRACKETS =
  '<rect x="3" y="4" width="2" height="1"/><rect x="11" y="4" width="2" height="1"/>' +
  '<rect x="2" y="5" width="2" height="1"/><rect x="12" y="5" width="2" height="1"/>' +
  '<rect x="1" y="6" width="2" height="1"/><rect x="13" y="6" width="2" height="1"/>' +
  '<rect x="0" y="7" width="2" height="2"/><rect x="14" y="7" width="2" height="2"/>' +
  '<rect x="1" y="9" width="2" height="1"/><rect x="13" y="9" width="2" height="1"/>' +
  '<rect x="2" y="10" width="2" height="1"/><rect x="12" y="10" width="2" height="1"/>' +
  '<rect x="3" y="11" width="2" height="1"/><rect x="11" y="11" width="2" height="1"/>';
const SLASH = [9, 9, 8, 8, 7, 7, 6, 6, 5, 5]
  .map((x, i) => `<rect x="${x}" y="${i + 3}" width="2" height="1"/>`)
  .join("");

const svg = (slash: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">` +
  `<style>.i{fill:#17161a}@media (prefers-color-scheme:dark){.i{fill:#eee8dd}}</style>` +
  `<g class="i">${BRACKETS}</g><g fill="${slash}">${SLASH}</g></svg>`;

export function setupFavicon(site: Site) {
  const link = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]');
  if (!link) return;
  const css = getComputedStyle(document.documentElement);
  site.onChapter((c) => {
    const colour = c.color === "paper" ? css.getPropertyValue("--accent") : css.getPropertyValue(`--c-${c.color}`);
    if (colour.trim()) link.href = `data:image/svg+xml,${encodeURIComponent(svg(colour.trim()))}`;
  });
}
