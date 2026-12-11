import type { ImgHTMLAttributes } from "react";

/** Stand-in for next/image after the move from Next.js to Astro. */
type Props = ImgHTMLAttributes<HTMLImageElement> & { priority?: boolean };

export default function Image({ priority, ...props }: Props) {
  return <img loading={priority ? "eager" : "lazy"} decoding="async" {...props} />;
}
