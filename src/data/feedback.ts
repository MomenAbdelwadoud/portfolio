export interface Quote {
  text: string;
  name: string;
  role: string;
  year: number;
  /** Arabic quotes render right-to-left and are never split into characters (it breaks the joins). */
  rtl?: boolean;
}

// Kept in the language they were said in.
export const feedback: Quote[] = [
  { text: "One of the best college students in Sudan.", name: "Yousif Yahia", role: "Founder, Savannah", year: 2021 },
  { text: "والله شغال معانا شغل مقففل عديييل اببشششرر 😍", name: "M. Almodather Satti", role: "Founder, Jumla", year: 2026, rtl: true },
  { text: "He takes ownership of his work from design through deployment.", name: "M. Sati", role: "Founder, ecg.team", year: 2025 },
  { text: "ما شاء الله شغل جميل و محترم ❤️", name: "Nawaf", role: "Raid Org", year: 2025, rtl: true },
];
