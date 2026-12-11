import { points } from "../../data/content";
import { hero } from "./hero";
import { what } from "./what";
import { intro } from "./intro";
import { timeline } from "./timeline";
import { feedback } from "./feedback";
import { links } from "./links";
import { tech } from "./tech";
import { setup } from "./setup";
import { wait } from "./wait";
import { showcase } from "./showcase";
import { ai } from "./ai";
import { point } from "./points";
import { goodat } from "./goodat";
import { contact } from "./contact";
import type { SlideBuilder } from "./types";

// Keyed by data-slide. The four "what matters" slides share one builder.
export const builders: Record<string, SlideBuilder> = {
  hero,
  what,
  intro,
  timeline,
  feedback,
  links,
  tech,
  setup,
  wait,
  showcase,
  ai,
  ...Object.fromEntries(points.map((p) => [p.id, point])),
  "good-at": goodat,
  contact,
};
