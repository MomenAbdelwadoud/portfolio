import type { IconName } from "../lib/pixel-icons";

export interface Link {
  title: string;
  source: string;
  url: string;
  cover: string;
}

/** Things that made me a slightly better person. */
export const helpful: Link[] = [
  {
    title: "How to fix your entire life in 1 day",
    source: "Dan Koe · X",
    url: "https://x.com/thedankoe/status/2010751592346030461",
    cover: "/covers/x-post.webp",
  },
  {
    title: "HUMAN.md",
    source: "Briana May · human-md.ai",
    url: "https://www.human-md.ai/",
    cover: "/covers/human-md.webp",
  },
  {
    title: "Show Your Work!",
    source: "Austin Kleon · book",
    url: "https://austinkleon.com/show-your-work/",
    cover: "/covers/show-your-work.webp",
  },
  {
    title: "Catastrotivity Ep. 1 — You're an Artist, Harry",
    source: "exurb2a · podcast",
    url: "https://www.youtube.com/watch?v=5Tx6U5OhMDg",
    cover: "/covers/5Tx6U5OhMDg.webp",
  },
  {
    title: "The Toxic World of Self Help",
    source: "James Jani · YouTube",
    url: "https://youtu.be/dmLTLkCBSN8",
    cover: "/covers/dmLTLkCBSN8.webp",
  },
];

/** Tech channels worth the subscribe button. */
export const channels: Link[] = [
  {
    title: "LGTM, Ship It: The AI Code Review Problem",
    source: "Syntax",
    url: "https://www.youtube.com/watch?v=6tZ_R4m_Oc4",
    cover: "/covers/6tZ_R4m_Oc4.webp",
  },
  {
    title: "The weird history of the internet...",
    source: "Fireship",
    url: "https://www.youtube.com/watch?v=7B0ydm64cV8",
    cover: "/covers/7B0ydm64cV8.webp",
  },
  {
    title: "Why Programmers adopt Bad Ideas",
    source: "NeetCode",
    url: "https://www.youtube.com/watch?v=Z8B4BSi35CI",
    cover: "/covers/Z8B4BSi35CI.webp",
  },
  {
    title: "AI Learns to Play Mario",
    source: "Code Bullet",
    url: "https://www.youtube.com/watch?v=zy-ZowzY8rI",
    cover: "/covers/zy-ZowzY8rI.webp",
  },
  {
    title: "I Tried Designing My FIRST Linux UI",
    source: "Juxtopposed",
    url: "https://www.youtube.com/watch?v=prG9xFkvlNg",
    cover: "/covers/prG9xFkvlNg.webp",
  },
];

export interface Tool {
  name: string;
  url: string;
  icon?: IconName;
  /** Text badge for tools without a pixel icon. */
  badge?: string;
}

export const tools: Tool[] = [
  { name: "I use Arch BTW", url: "https://omarchy.org/", icon: "arch" },
  { name: "T3 Code", url: "https://t3.codes/", badge: "T3" },
  { name: "Hermes", url: "https://hermesagent.com/", icon: "hermes" },
  { name: "Zed Editor", url: "https://zed.dev/", icon: "zed" },
  { name: "Bun", url: "https://bun.com/", icon: "bun" },
  {
    name: "ESP32",
    url: "https://www.espressif.com/en/products/socs/esp32",
    icon: "chip",
  },
  { name: "React", url: "https://react.dev/", icon: "react" },
  { name: "Git", url: "https://git-scm.com/", icon: "git" },
  { name: "Figma", url: "https://www.figma.com/", icon: "figma" },
];

/** Things a recruiter might ask to see. */
export const asks = [
  "A caching-optimised React app",
  "A scalable NestJS server",
  "Secure full-stack infrastructure",
  "A real-time dashboard over websockets",
  "An offline-first mobile app",
  "A multi-tenant SaaS with roles and permissions",
  "A CI pipeline that doesn't flake",
  "A payment flow that survives every edge case",
  "A queue-backed job scheduler",
  "An admin panel with 100+ routes",
  "Arabic + English website, RTL included",
  "A smart IoT System",
  "An AI feature that isn't just a chatbot",
  "An actual robot",
  "Something nobody has built before",
];

export interface Point {
  id: string;
  word: string;
  /** One line per step. */
  lines: string[];
  icon: IconName;
  color: string;
  /** Shows up as its own step, after the lines. */
  watch?: { title: string; url: string };
}

/** What still matters when the building part is cheap. */
export const points: Point[] = [
  {
    id: "ownership",
    word: "Ownership",
    lines: [
      "If we're not careful, AI agents can take away our sense of ownership over what we build, and with it the care to make the best version we can.",
    ],
    icon: "key",
    color: "yellow",
  },
  {
    id: "taste",
    word: "Taste",
    lines: [
      "A model is always confident. You have to be able to tell a good response from a not-so-good one.",
    ],
    icon: "palette",
    color: "pink",
  },
  {
    id: "orchestration",
    word: "Orchestration",
    lines: ["You need to learn how to use these tools."],
    icon: "robot",
    color: "lilac",
    watch: {
      title: "All Code Is Slop (Except Mine)",
      url: "https://www.youtube.com/watch?v=O_zcc6Xl12g",
    },
  },
  {
    id: "keeping-up",
    word: "Keeping up",
    lines: [
      "Stay up to date with software engineering news, so you can make the right architecture decisions.",
      "A small decision at the start of a project will save you a ton later.",
    ],
    icon: "bolt",
    color: "mint",
  },
];

/** The skills list this site refuses to show, shown anyway, then redacted. */
export const skillsNobodyNeeds = [
  "React",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "NestJS",
  "Next.js",
  "Astro",
  "Express",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Prisma",
  "Docker",
  "Kubernetes",
  "AWS",
  "GCP",
  "Nginx",
  "Linux",
  "Git",
  "GitHub Actions",
  "CI/CD",
  "REST",
  "GraphQL",
  "WebSockets",
  "Tailwind",
  "CSS",
  "HTML",
  "Figma",
  "React Native",
  "Flutter",
  "Python",
  "C++",
  "Arduino",
  "ESP32",
  "Bun",
  "Vite",
  "Jest",
  "Playwright",
  "Agile",
  "Clean Code",
  "Problem Solving",
  "Team Player",
];
