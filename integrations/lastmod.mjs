import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";

/**
 * Änderungsdatum je Seite für die Sitemap: Es zählt nur, wann sich der Inhalt
 * der Seite geändert hat, nicht Layout oder Technik.
 * - Beiträge und Stellen: Datum aus den Kopfdaten (reviewedAt, sonst publishedAt)
 * - übrige Seiten: letzter Commit, der ihre Texte in der Sprachdatei geändert hat
 * - Seiten mit Text in der Seitendatei: letzter Commit dieser Datei
 * Ist kein Datum bekannt, bleibt lastmod weg.
 */
const TEXTS = {
  "": ["start", "landing"],
  "6g": ["sixg"],
  about: ["about"],
  automotive: ["automotive"],
  capabilities: ["capabilities", "services"],
  careers: ["careers"],
  "connectivity-platform": ["platform"],
  contact: ["contact"],
  esim: ["esim"],
  frmcs: ["frmcs"],
  "germany-us": ["atlantic"],
  iot: ["iot"],
  kritis: ["kritis"],
  ntn: ["ntn"],
  "private-5g": ["private5g"],
};

const git = (args, input) =>
  execFileSync("git", args, { encoding: "utf-8", input, maxBuffer: 256 * 1024 * 1024, stdio: ["pipe", "pipe", "ignore"] });

/** Cloudflare holt je nach Einstellung nur den letzten Commit; dann die Historie nachladen. */
function hasHistory() {
  try {
    if (git(["rev-parse", "--is-shallow-repository"]).trim() === "true") git(["fetch", "--unshallow", "--quiet"]);
    return git(["rev-parse", "--is-shallow-repository"]).trim() === "false";
  } catch {
    return false;
  }
}

/** Alle Stände einer Datei, neuester zuerst: [{ date, text }] */
function versions(file) {
  const commits = git(["log", "--format=%H %cI", "--", file]).trim().split("\n").filter(Boolean);
  const out = execFileSync("git", ["cat-file", "--batch"], {
    input: commits.map((line) => `${line.split(" ")[0]}:${file}\n`).join(""),
    maxBuffer: 256 * 1024 * 1024,
  });
  const result = [];
  let pos = 0;
  for (const line of commits) {
    const end = out.indexOf(10, pos);
    const size = Number(out.toString("utf-8", pos, end).split(" ")[2]);
    if (!Number.isFinite(size)) break; // Datei in diesem Commit gelöscht
    result.push({ date: line.split(" ")[1], text: out.toString("utf-8", end + 1, end + 1 + size) });
    pos = end + 1 + size + 1;
  }
  return result;
}

const parsed = new Map();
function dictionaryVersions(lang) {
  if (!parsed.has(lang)) {
    parsed.set(
      lang,
      versions(`src/i18n/${lang}.json`).map(({ date, text }) => ({ date, dict: JSON.parse(text) })),
    );
  }
  return parsed.get(lang);
}

/** Datum des Commits, seit dem die genannten Textblöcke unverändert sind. */
function textsChangedAt(lang, keys) {
  const all = dictionaryVersions(lang);
  if (all.length === 0) return undefined;
  const pick = ({ dict }) => JSON.stringify(keys.map((key) => dict[key]));
  const current = pick(all[0]);
  let date = all[0].date;
  for (const version of all) {
    if (pick(version) !== current) break;
    date = version.date;
  }
  return date;
}

const DATE = /^(reviewedAt|publishedAt):\s*["']?(\d{4}-\d{2}-\d{2})/gm;
function frontMatterDate(file) {
  const head = readFileSync(file, "utf-8").split(/^---\s*$/m)[1] ?? "";
  if (/^draft:\s*true/m.test(head)) return undefined;
  const dates = Object.fromEntries([...head.matchAll(DATE)].map(([, key, value]) => [key, value]));
  return [dates.reviewedAt, dates.publishedAt].filter(Boolean).sort().at(-1);
}

const latest = (dates) => dates.filter(Boolean).sort((a, b) => Date.parse(a) - Date.parse(b)).at(-1);

let historyKnown;
const history = () => (historyKnown ??= hasHistory());

export function lastModified(pathname) {
  const [lang, section = "", slug] = pathname.split("/").filter(Boolean);
  if (!lang) return undefined;
  const folder = { blog: "src/content/blog", careers: "src/content/jobs" }[section];
  if (folder && slug) {
    const file = ["md", "mdx"].map((ext) => `${folder}/${slug}.${lang}.${ext}`).find((f) => existsSync(f));
    return file && frontMatterDate(file);
  }
  const entries = folder
    ? readdirSync(folder)
        .filter((name) => name.endsWith(`.${lang}.md`) || name.endsWith(`.${lang}.mdx`))
        .map((name) => frontMatterDate(`${folder}/${name}`))
    : [];
  if (section === "blog") return latest(entries);
  if (!history()) return latest(entries);
  if (section in TEXTS) return latest([textsChangedAt(lang, TEXTS[section]), ...entries]);
  return git(["log", "-1", "--format=%cI", "--", `src/pages/[lang]/${section}.astro`]).trim() || undefined;
}
