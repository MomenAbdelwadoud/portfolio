import { execSync } from "node:child_process";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function partOfDay(hour: number) {
  if (hour < 5) return "night";
  if (hour < 12) return "morning";
  if (hour < 17) return "afternoon";
  if (hour < 21) return "evening";
  return "night";
}

/**
 * "on a Thursday evening", read from git at build time in the committer's own timezone.
 * Falls back to "on a random evening" when git isn't available.
 */
export function lastCommit(): { author: string; when: string } {
  try {
    const [author, iso] = execSync("git log -1 --format=%an%n%cI", { encoding: "utf8" }).trim().split("\n");
    // %cI keeps the committer's offset, so the wall-clock time is right there in the string.
    const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2})/);
    if (!m) throw new Error("unexpected date");
    const day = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).getUTCDay();
    return { author: author.replace(/\s+/g, ""), when: `on a ${DAYS[day]} ${partOfDay(+m[4])}` };
  } catch {
    return { author: "MomenAbdelwadoud", when: "on a random evening" };
  }
}
