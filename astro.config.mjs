import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { appendFileSync, readFileSync, realpathSync } from "node:fs";

const SITE = "https://www.sajconnect.com";

/**
 * Ohne Schrägstrich am Ende antwortet Cloudflare mit 307 (vorübergehend).
 * Für jede gebaute Seite kommt deshalb eine feste 301-Regel in dist/_redirects,
 * z. B. "/de/6g /de/6g/ 301". Handgepflegte Regeln aus public/_redirects bleiben vorn.
 */
function slashRedirects() {
  return {
    name: "saj-slash-redirects",
    hooks: {
      "astro:build:done": ({ dir, pages, logger }) => {
        const file = new URL("_redirects", dir);
        const existing = readFileSync(file, "utf-8");
        const known = new Set(
          existing
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter((line) => line && !line.startsWith("#"))
            .map((line) => line.split(/\s+/)[0]),
        );
        const rules = pages
          .map((page) => page.pathname)
          .filter((path) => path && path.endsWith("/") && path !== "404/")
          .map((path) => `/${path.replace(/\/$/, "")}`)
          .filter((from) => !known.has(from))
          .sort()
          .map((from) => `${from}  ${from}/  301`);
        appendFileSync(
          file,
          `\n# Schrägstrich am Ende: 301 statt 307 (beim Build erzeugt, ${rules.length} Regeln)\n${rules.join("\n")}\n`,
        );
        logger.info(`${rules.length} Weiterleitungen auf den Schrägstrich am Ende ergänzt`);
      },
    },
  };
}

export default defineConfig({
  site: SITE,
  trailingSlash: "ignore",
  build: {
    format: "directory",
  },
  integrations: [
    slashRedirects(),
    react(),
    mdx(),
    sitemap({
      // Redaktionsoberfläche gehört nicht in die Sitemap, die Wurzel "/" auch nicht
      // (sie leitet per 301 auf /de/ weiter).
      filter: (page) => {
        const path = new URL(page).pathname;
        return path !== "/" && !/^\/(admin|verwaltung)\/?$/.test(path);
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
