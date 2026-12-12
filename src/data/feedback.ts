export interface Quote {
  text: string;
  name: string;
  role: string;
  year: number;
  /** Arabic quotes render right-to-left and are never split into characters (it breaks the joins). */
  rtl?: boolean;
  /** Set for the people who stand as references; they're listed at the bottom of the Resume popup. */
  linkedin?: string;
}

// Kept in the language they were said in.
export const feedback: Quote[] = [
  { text: "One of the best college students in Sudan.", name: "Yousif Yahia", role: "Founder, Savannah", year: 2021, linkedin: "https://www.linkedin.com/in/yousif-yahya/" },
  { text: "والله شغال معانا شغل مقففل عديييل اببشششرر 😍", name: "M. Almodather Satti", role: "Managing partner, Suhub", year: 2026, rtl: true, linkedin: "https://www.linkedin.com/in/mohamed-almudather-satti-988253140/" },
  { text: "He takes ownership of his work from design through deplgoyment.", name: "M. Sati", role: "Founder, ecg.team", year: 2025 },
  { text: "ما شاء الله شغل جميل و محترم ❤️", name: "Mona Faisal", role: "CEO, Raid Association", year: 2025, rtl: true },
];
