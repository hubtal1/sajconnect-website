import { readFileSync, writeFileSync } from "node:fs";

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
export function slashRedirects() {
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
