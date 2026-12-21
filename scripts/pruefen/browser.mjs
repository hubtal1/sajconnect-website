// Gemeinsame Helfer der Browser-Prüfungen.
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const own = process.env.PLAYWRIGHT_MODUL;
let playwright;
try {
  playwright = await import(own ? (existsSync(own) ? pathToFileURL(own).href : own) : "playwright");
} catch {
  console.error("Playwright fehlt, siehe scripts/pruefen/README.md");
  process.exit(1);
}
export const { chromium } = playwright;

/** Fügt Adresse und Pfad zusammen; der Pfad darf ohne "/" beginnen, weil Git Bash ihn sonst umschreibt. */
export const url = (base, path) => `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;

export const isLive = (base) => new URL(base).hostname === "www.sajconnect.com";

/** Adressen aus der Sitemap des lokalen Baus. */
export const sitemapPaths = () =>
  [...readFileSync("dist/sitemap-0.xml", "utf-8").matchAll(/<loc>https:\/\/www\.sajconnect\.com([^<]*)</g)].map((m) => m[1]);

/** Sammelt Konsolenfehler und Skriptabbrüche einer Seite. */
export function watch(page) {
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 220)));
  page.on("pageerror", (e) => errors.push("pageerror " + e.message.slice(0, 200)));
  return errors;
}

/**
 * Cloudflare fügt live je Seite ein eigenes Bot-Skript ein, das die CSP sperrt. Diese Meldungen
 * zählen nicht als Fehler; `allowed` begrenzt ihre Zahl, damit eigene gesperrte Skripte auffallen.
 */
export function ownErrors(errors, allowed = Infinity) {
  let left = allowed;
  return errors.filter((text) => !(text.includes("Executing inline script") && left-- > 0));
}
