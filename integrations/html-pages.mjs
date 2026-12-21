import { existsSync, readFileSync } from "node:fs";

/** Gebaute HTML-Datei einer Seite, z. B. "/de/6g/" -> dist/de/6g/index.html; undefined, wenn es sie nicht gibt. */
export function readPage(distDir, pathname) {
  const path = decodeURIComponent(pathname).replace(/^\/|\/$/g, "");
  const file = [`${path ? `${path}/` : ""}index.html`, `${path}.html`].map((f) => new URL(f, distDir)).find((f) => existsSync(f));
  return file && readFileSync(file, "utf-8");
}

/** Wert des Robots-Metatags der Seite ("noindex, follow") oder undefined. */
export function robotsMeta(html) {
  return html?.match(/<meta name="robots" content="([^"]*)"/)?.[1];
}

export function isNoindex(html) {
  return /\bnoindex\b/.test(robotsMeta(html) ?? "");
}
