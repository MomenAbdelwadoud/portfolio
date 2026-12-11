export const $ = (root: Element, sel: string) =>
  root.querySelector<HTMLElement>(sel)!;
export const $$ = (root: Element, sel: string) => [
  ...root.querySelectorAll<HTMLElement>(sel),
];
