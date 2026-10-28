// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://reitverein-gut-hanbruch.de",
  server: { host: "0.0.0.0", port: 5173 },
  devToolbar: { enabled: false },
  // The old members area was dropped in the redesign
  redirects: { "/mitglieder": "/verein" },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404") && !page.includes("/mitglieder"),
    }),
  ],
});
