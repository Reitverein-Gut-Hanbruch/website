// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Deploy target: the real domain by default; the GitHub Pages workflow sets SITE_URL and BASE_PATH.
const site = process.env.SITE_URL ?? "https://reitverein-gut-hanbruch.de";
const base = process.env.BASE_PATH ?? "/";

/** Prefix root-relative links and images in Markdown posts with the deploy base path. */
function rehypeBasePath() {
  const prefix = base.replace(/\/$/, "");
  const fix = (value) => (typeof value === "string" && value.startsWith("/") && !value.startsWith("//") ? prefix + value : value);
  const walk = (node) => {
    if (node.type === "element" && node.properties) {
      node.properties.href = fix(node.properties.href);
      node.properties.src = fix(node.properties.src);
    }
    node.children?.forEach(walk);
  };
  return (tree) => {
    if (prefix) walk(tree);
  };
}

export default defineConfig({
  site,
  base,
  server: { host: "0.0.0.0", port: 5173 },
  devToolbar: { enabled: false },
  // The old members area was dropped in the redesign
  redirects: { "/mitglieder": `${base.replace(/\/$/, "")}/verein` },
  markdown: { rehypePlugins: [rehypeBasePath] },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404") && !page.includes("/mitglieder"),
    }),
  ],
});
