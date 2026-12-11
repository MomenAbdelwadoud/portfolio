# momen.codes

Personal site: full-screen slides that play one step per scroll, built with Astro and GSAP (SplitText).

## Run

```sh
bun install
bun dev        # http://localhost:4321
bun run build  # static output in dist/
```

## How it's put together

- `src/pages/index.astro`: the slides, in order. Each slide is a fixed layer in `#stage`.
- `src/scripts/engine.ts`: one paused timeline for the whole page, split into steps by "rest" points. A wheel flick, swipe or arrow key plays the next step at its own speed.
- `src/scripts/slides/*.ts`: per-slide animation; each `rest()` ends a step (one "→" in the content).
- `src/scripts/transitions.ts`: slide-to-slide transitions (`zoom`, `blocks`, `sweep`, `shutter`, `push`), picked with `data-out` on the slide's `.variant` layer.
- `src/styles/tokens.css`: fonts, type scale and palette (light/dark, one flat colour per chapter).
- `src/lib/pixel-icons.ts`: hand-drawn 16×16 icons.
- `/archive`: the previous portfolio (React), not linked from the site.

## Review aids

`/?splash` replays the splash.
