import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

const SITE_URL =
  process.env.SITE_URL || "https://www.churchstreetsolicitors.com";

export default defineConfig({
  site: SITE_URL,
  output: "static",
  trailingSlash: "never",
  compressHTML: true,
  build: {
    inlineStylesheets: "auto",
  },
  redirects: {
    "/our-fees": "/our-fee",
    "/immigration": "/area-of-practice",
  },
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) =>
        !page.endsWith("/404") &&
        !page.endsWith("/our-fees") &&
        !page.endsWith("/immigration"),
      changefreq: "monthly",
      priority: 0.8,
      lastmod: new Date(),
      serialize(item) {
        if (item.url === `${SITE_URL}/` || item.url === SITE_URL) {
          item.priority = 1.0;
          item.changefreq = "weekly";
        } else if (
          item.url.includes("/area-of-practice") ||
          item.url.includes("/our-fee")
        ) {
          item.priority = 0.9;
        }
        return item;
      },
    }),
  ],
});
