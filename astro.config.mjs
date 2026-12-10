import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync, realpathSync } from "node:fs";

const SITE = "https://www.sajconnect.com";

/** Seiten, die bewusst nicht in die Sitemap gehören (Redaktion, noindex). */
const SITEMAP_EXCLUDE = /^\/(admin|verwaltung|de\/do-not-sell)\/?$/;

/**
 * Quelldateien einer Seite für das lastmod der Sitemap:
 * Blogbeitrag/Stelle = ihre Markdown-Datei, sonst Seitendatei + Sprachdatei.
 */
function sourceFiles(pathname) {
  const [lang, section, slug] = pathname.split("/").filter(Boolean);
  if (!lang) return [];
  const i18n = `src/i18n/${lang}.json`;
  if (!section) return ["src/pages/[lang]/index.astro", i18n];
  if (section === "blog" && slug) return [`src/content/blog/${slug}.${lang}.md`, `src/content/blog/${slug}.${lang}.mdx`];
  if (section === "careers" && slug) return [`src/content/jobs/${slug}.${lang}.md`];
  if (section === "blog") return ["src/pages/[lang]/blog/index.astro", "src/content/blog", i18n];
  if (section === "careers") return ["src/pages/[lang]/careers/index.astro", "src/content/jobs", i18n];
  return [`src/pages/[lang]/${section}.astro`, i18n];
}

const lastmodCache = new Map();
/** Datum des letzten Commits, der die Quelldateien geändert hat; ohne Git (oder ohne Treffer) undefined. */
function lastModified(pathname) {
  if (lastmodCache.has(pathname)) return lastmodCache.get(pathname);
  let value;
  const files = sourceFiles(pathname);
  if (files.length) {
    try {
      const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], { encoding: "utf-8", stdio: ["ignore", "pipe", "ignore"] }).trim();
      value = out || undefined;
    } catch {
      value = undefined;
    }
  }
  lastmodCache.set(pathname, value);
  return value;
}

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
      // Redaktionsoberfläche und noindex-Seiten gehören nicht in die Sitemap, die Wurzel "/"
      // auch nicht (sie leitet per 301 auf /de/ weiter).
      filter: (page) => {
        const path = new URL(page).pathname;
        return path !== "/" && !SITEMAP_EXCLUDE.test(path);
      },
      // lastmod aus Git; x-default zeigt wie auf den Seiten selbst auf die deutsche Fassung.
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
