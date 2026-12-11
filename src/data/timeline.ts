import type { IconName } from "../lib/pixel-icons";

export interface Milestone {
  year: number;
  text: string;
  icon: IconName;
  /** Conventional-commit flavour for the git log version. */
  commit: string;
  hash: string;
}

export const timeline: Milestone[] = [
  { year: 2015, icon: "terminal", text: "Wrote my first line of code (in Visual Basic)", commit: "feat: first line of code (Visual Basic)", hash: "a1f3c09" },
  { year: 2017, icon: "medal", text: "Gold medal at the national high-school CS competition", commit: "feat: gold medal, national high-school CS competition", hash: "7be21d4" },
  { year: 2018, icon: "phone", text: "Shipped my first Android app", commit: "feat: ship first Android app", hash: "3c9e0aa" },
  { year: 2019, icon: "robot", text: "My first international robotics competition", commit: "feat(robots): first international robotics competition", hash: "e5d17b2" },
  { year: 2020, icon: "coffee", text: "My first hackathon", commit: "feat: survive first hackathon", hash: "91ab4f0" },
  { year: 2021, icon: "briefcase", text: "My first professional experience", commit: "feat: first professional experience", hash: "0f2c8d1" },
];
