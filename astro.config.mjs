import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { readFileSync, realpathSync, writeFileSync } from "node:fs";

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

// Cloudflare-Grenzen für _redirects: 2000 feste, 100 dynamische Regeln.
// Achtung: Ab der ersten Regel mit Platzhalter (* oder :name) in der Quelle
// zählt Cloudflare jede weitere Regel als dynamisch, auch feste. Ein Verstoß
// fällt erst beim Hochladen auf ("Invalid _redirects configuration"), deshalb
// prüft der Build die Zählung selbst und bricht vorher ab.
const MAX_STATIC_REDIRECTS = 2000;
const MAX_DYNAMIC_REDIRECTS = 100;

function redirectSource(line) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("#")) return undefined;
  return trimmed.split(/\s+/)[0];
}

function isDynamicSource(from) {
  return /[*:]/.test(from);
}

function countRedirectRules(lines) {
  let fixed = 0;
  let dynamic = 0;
  let firstOverflow;
  lines.forEach((line, index) => {
    const from = redirectSource(line);
    if (from === undefined) return;
    if (dynamic === 0 && !isDynamicSource(from)) {
      fixed += 1;
    } else {
      dynamic += 1;
    }
    if (firstOverflow === undefined && (fixed > MAX_STATIC_REDIRECTS || dynamic > MAX_DYNAMIC_REDIRECTS)) {
      firstOverflow = index + 1;
    }
  });
  return { fixed, dynamic, firstOverflow };
}

/**
 * Ohne Schrägstrich am Ende antwortet Cloudflare mit 307 (vorübergehend).
 * Für jede gebaute Seite kommt deshalb eine feste 301-Regel in dist/_redirects,
 * z. B. "/de/6g /de/6g/ 301". Die Regeln stehen nach den handgepflegten festen
 * Regeln aus public/_redirects und vor der ersten Regel mit Platzhalter.
 */
function slashRedirects() {
  return {
    name: "saj-slash-redirects",
    hooks: {
      "astro:build:done": ({ dir, pages, logger }) => {
        const file = new URL("_redirects", dir);
        const lines = readFileSync(file, "utf-8").replace(/\r?\n$/, "").split(/\r?\n/);
        const known = new Set(lines.map(redirectSource).filter(Boolean));
        const rules = pages
          .map((page) => page.pathname)
          .filter((path) => path && path.endsWith("/") && path !== "404/")
          .map((path) => `/${path.replace(/\/$/, "")}`)
          .filter((from) => !known.has(from))
          .sort()
          .map((from) => `${from}  ${from}/  301`);
        const block = [
          `# Schrägstrich am Ende: 301 statt 307 (beim Build erzeugt, ${rules.length} Regeln)`,
          ...rules,
          "",
        ];

        // Vor der ersten dynamischen Regel einfügen, samt der Kommentare direkt darüber.
        let insertAt = lines.findIndex((line) => {
          const from = redirectSource(line);
          return from !== undefined && isDynamicSource(from);
        });
        if (insertAt === -1) {
          insertAt = lines.length;
          block.unshift("");
        } else {
          while (insertAt > 0 && lines[insertAt - 1].trim().startsWith("#")) insertAt -= 1;
        }
        lines.splice(insertAt, 0, ...block);

        const { fixed, dynamic, firstOverflow } = countRedirectRules(lines);
        if (firstOverflow !== undefined) {
          throw new Error(
            `dist/_redirects überschreitet die Cloudflare-Grenzen ab Zeile ${firstOverflow}: ` +
              `${fixed} feste (max. ${MAX_STATIC_REDIRECTS}), ${dynamic} dynamische (max. ${MAX_DYNAMIC_REDIRECTS}). ` +
              "Regeln mit * oder :name gehören ans Ende von public/_redirects.",
          );
        }
        writeFileSync(file, `${lines.join("\n")}\n`);
        logger.info(
          `${rules.length} Weiterleitungen auf den Schrägstrich am Ende ergänzt (${fixed} feste, ${dynamic} dynamische Regeln)`,
        );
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
