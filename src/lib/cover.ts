/**
 * Covers ship at 800px wide plus a 400px copy (`name-400.webp`, made with
 * `vips thumbnail name.webp name-400.webp[Q=78,strip] 400`). Cards are at most ~19rem wide,
 * so phones and 1x screens take the small one.
 */
export const coverSrcset = (src: string) =>
  `${src.replace(/\.webp$/, "-400.webp")} 400w, ${src} 800w`;
