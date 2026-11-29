import { defineConfig } from "astro/config";

// Static output: the whole site is pre-built HTML. GitHub Actions rebuilds it
// on a schedule, which is what makes the feeds "live" without a server.
export default defineConfig({
  site: "https://www.elijahmckenney.com",
  output: "static",
  trailingSlash: "always",
  // Inline CSS keeps every page self-contained (no extra requests, and the
  // built files work from any host or subfolder).
  build: { format: "directory", inlineStylesheets: "always" },
});
