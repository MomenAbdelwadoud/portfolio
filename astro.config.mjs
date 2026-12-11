import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://momen.codes",
  integrations: [react()],
  devToolbar: { enabled: false },
  // The site CSS is small; inlining it saves a render-blocking round trip before first paint.
  build: { inlineStylesheets: "always" },
});
