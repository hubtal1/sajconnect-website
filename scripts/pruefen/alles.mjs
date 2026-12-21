// Startet alle Prüfungen gleichzeitig. Aufruf: node scripts/pruefen/alles.mjs <adresse>
import { spawn } from "node:child_process";

const base = process.argv[2]?.replace(/\/$/, "");
if (!base) {
  console.error("Aufruf: node scripts/pruefen/alles.mjs <adresse>");
  process.exit(1);
}
const python = process.env.PYTHON ?? (process.platform === "win32" ? "python" : "python3");
const checks = [
  ["Bau", python, "bau.py"],
  ["Editor", process.execPath, "editor.mjs"],
  ["Adressen", python, "adressen.py"],
  ["Inhalt", python, "inhalt.py"],
  ["Sprachlinks", python, "sprachlinks.py"],
  ["Sprachmenü", process.execPath, "sprachmenue.mjs"],
  ["Bedienung", process.execPath, "bedienung.mjs"],
];

const run = ([name, program, script]) =>
  new Promise((done) => {
    const child = spawn(program, [`scripts/pruefen/${script}`, base], { env: { ...process.env, PYTHONIOENCODING: "utf-8" } });
    let text = "";
    child.stdout.on("data", (part) => (text += part));
    child.stderr.on("data", (part) => (text += part));
    child.on("error", (error) => done({ name, text: error.message, code: 1 }));
    child.on("close", (code) => done({ name, text, code }));
  });

const results = await Promise.all(checks.map(run));
for (const { name, text, code } of results) console.log(`=== ${name}: ${code ? "ABWEICHUNG" : "OK"}\n${text.trimEnd()}\n`);
const failed = results.filter((result) => result.code).map((result) => result.name);
console.log(failed.length ? `Bitte ansehen: ${failed.join(", ")}` : "Alles in Ordnung.");
process.exit(failed.length ? 1 : 0);
