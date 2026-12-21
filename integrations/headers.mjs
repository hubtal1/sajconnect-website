import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { isNoindex, readPage, robotsMeta } from "./html-pages.mjs";

const PLACEHOLDER = "{{inline-script-hashes}}";
const MAX_LINE = 2000; // Cloudflare-Grenze je Zeile in _headers

/** Skripte, die direkt im HTML stehen und vom Browser ausgeführt werden (kein src, kein JSON). */
function inlineScripts(html) {
  return [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
    .filter(([, attrs, code]) => !/\ssrc=/.test(attrs) && !/type="application\/(ld\+)?json"/.test(attrs) && code.trim())
    .map(([, , code]) => code);
}

/**
 * Ergänzt dist/_headers aus den fertig gebauten Seiten:
 * 1. Content-Security-Policy: Prüfsumme (Hash) jedes Inline-Skripts statt 'unsafe-inline'.
 *    Eine gemeinsame Liste für alle Seiten, weil bei einem Seitenwechsel über den
 *    ClientRouter die Richtlinie der zuerst geladenen Seite weiter gilt.
 * 2. X-Robots-Tag für jede Seite, die im HTML auf noindex steht.
 */
export function buildHeaders() {
  return {
    name: "saj-headers",
    hooks: {
      "astro:build:done": ({ dir, pages, logger }) => {
        const file = new URL("_headers", dir);
        const hashes = new Set();
        const robotsRules = [];
        for (const { pathname } of pages) {
          const html = readPage(dir, pathname);
          if (html === undefined) throw new Error(`Gebaute Seite nicht gefunden: ${pathname}`);
          for (const code of inlineScripts(html)) {
            hashes.add(`'sha256-${createHash("sha256").update(code, "utf-8").digest("base64")}'`);
          }
          // Startseite "/" leitet nur weiter; eine Regel dafür würde als "/*" die ganze Website treffen.
          if (isNoindex(html) && pathname !== "404/" && pathname !== "") {
            robotsRules.push(`/${pathname.replace(/\/$/, "")}/*`, `  X-Robots-Tag: ${robotsMeta(html)}`, "");
          }
        }

        const source = readFileSync(file, "utf-8");
        if (!source.includes(PLACEHOLDER)) throw new Error(`public/_headers enthält ${PLACEHOLDER} nicht mehr`);
        const result = [
          source.replaceAll(PLACEHOLDER, [...hashes].sort().join(" ")).trimEnd(),
          "",
          "# Seiten mit noindex (beim Build aus dem HTML übernommen)",
          ...robotsRules,
        ].join("\n");

        const tooLong = result.split("\n").findIndex((line) => line.length > MAX_LINE);
        if (tooLong !== -1) throw new Error(`dist/_headers: Zeile ${tooLong + 1} ist länger als ${MAX_LINE} Zeichen`);
        writeFileSync(file, result);
        logger.info(`${hashes.size} Inline-Skripte per Hash freigegeben, ${robotsRules.length / 3} Seiten auf noindex`);
      },
    },
  };
}
