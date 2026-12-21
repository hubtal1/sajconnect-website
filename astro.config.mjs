import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { realpathSync } from "node:fs";
import { buildHeaders } from "./integrations/headers.mjs";
import { isNoindex, readPage } from "./integrations/html-pages.mjs";
import { lastModified } from "./integrations/lastmod.mjs";
import { slashRedirects } from "./integrations/slash-redirects.mjs";
import { FIGURES_VERSION } from "./src/figures/figures.mjs";
import { postFigures } from "./src/figures/remark.mjs";

const SITE = "https://www.sajconnect.com";

const DIST = new URL("dist/", import.meta.url);

export default defineConfig({
  site: SITE,
  trailingSlash: "ignore",
  build: {
    format: "directory",
    // CSS direkt in die Seite: kein zusätzlicher Abruf vor dem ersten Bild.
    inlineStylesheets: "always",
  },
  markdown: {
    // [[grafik:name]] in einem Beitrag wird zur Grafik aus src/figures/.
    remarkPlugins: [[postFigures, { version: FIGURES_VERSION }]],
  },
  integrations: [
    slashRedirects(),
    buildHeaders(),
    react(),
    mdx(),
    sitemap({
      // Seiten auf noindex gehören nicht in die Sitemap (entscheidet das fertige HTML), die
      // Wurzel "/" auch nicht (sie leitet per 301 auf /de/ weiter).
      filter: (page) => {
        const path = new URL(page).pathname;
        return path !== "/" && !isNoindex(readPage(DIST, path));
      },
      // x-default zeigt wie auf den Seiten selbst auf die deutsche Fassung.
      serialize: (item) => {
        const lastmod = lastModified(new URL(item.url).pathname);
        if (lastmod) item.lastmod = lastmod;
        const de = item.links?.find((link) => link.lang === "de-DE");
        if (de && !item.links.some((link) => link.lang === "x-default")) {
          item.links = [...item.links, { lang: "x-default", url: de.url }];
        }
        return item;
      },
      i18n: {
        defaultLocale: "de",
        locales: {
          de: "de-DE",
          en: "en-US",
          "pt-br": "pt-BR",
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    server: {
      fs: {
        // Allow serving through directory junctions (dev is sometimes started
        // via a junction path, which makes Vite see files as outside the root).
        allow: [fileURLToPath(new URL(".", import.meta.url)), realpathSync(fileURLToPath(new URL(".", import.meta.url)))],
      },
    },
  },
});
