// Jeder Beitrag und jede Stelle muss Einlesen und Speichern der Verwaltung unverändert überstehen.
// Aufruf: node scripts/pruefen/editor.mjs
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
// Beide kommen mit Astro, sie sind keine eigenen Abhängigkeiten.
import { transformSync } from "esbuild";
import yaml from "js-yaml";

// Lesen und Schreiben stehen im Editor selbst; der Abschnitt wird herausgelöst und ausgeführt.
const source = readFileSync("src/components/admin/AdminApp.tsx", "utf8").replace(/\r\n/g, "\n");
const from = Math.min(...["const q = (", "function parseScalar", "function parseMd"].map((s) => source.indexOf(s)).filter((i) => i >= 0));
const section = source.slice(from, source.indexOf("/* ---------- GitHub-API"));
const { code } = transformSync(`type Kind = string;\n${section}\nexport { parseMd, serializeMd };`, { loader: "tsx", format: "esm" });
const dir = mkdtempSync(join(tmpdir(), "editor-"));
writeFileSync(join(dir, "editor.mjs"), code);
const { parseMd, serializeMd } = await import(pathToFileURL(join(dir, "editor.mjs")).href);
rmSync(dir, { recursive: true });

/** Kopf und Text mit einem echten YAML-Leser, damit auch Felder auffallen, die der Editor übersieht. */
function read(text) {
  const [, head, body] = text.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const fields = { draft: false, tags: [], ...yaml.load(head) };
  return { fields: JSON.stringify(Object.entries(fields).sort(([a], [b]) => (a < b ? -1 : 1))), body: body.trim() };
}

let total = 0;
let bad = 0;
for (const kind of ["blog", "jobs"]) {
  for (const name of readdirSync(`src/content/${kind}`).filter((file) => file.endsWith(".md"))) {
    const raw = readFileSync(`src/content/${kind}/${name}`, "utf8");
    const { fm, body, locked } = parseMd(raw);
    // Gesperrte Beiträge lässt der Editor nicht speichern.
    if (locked) continue;
    total++;
    const before = read(raw);
    const after = read(serializeMd(kind, fm, body));
    if (before.fields === after.fields && before.body === after.body) continue;
    bad++;
    console.log("ABWEICHUNG", name, `\n  vorher  ${before.fields.slice(0, 400)}\n  nachher ${after.fields.slice(0, 400)}`);
  }
}
console.log(`${total - bad}/${total} Beiträge und Stellen bleiben unverändert`);
process.exit(bad ? 1 : 0);
