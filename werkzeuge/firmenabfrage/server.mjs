/** Startet die Firmenabfrage auf dem eigenen Rechner: node server.mjs [--demo] */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { api, SICHERHEIT } from "./api.mjs";

const demo = process.argv.includes("--demo");
const port = Number(process.env.PORT) || 4400;
try {
  process.loadEnvFile(new URL(".env", import.meta.url));
} catch {
  /* .env ist freiwillig, der Schlüssel darf auch aus der Umgebung kommen */
}
const schluessel = process.env.OPENREGISTER_API_KEY;
if (!schluessel && !demo) {
  console.error("OPENREGISTER_API_KEY fehlt. Mit Beispieldaten starten: node server.mjs --demo");
  process.exit(1);
}
const abruf = demo ? (await import("./demo.mjs")).demoAbruf : fetch;

const DATEIEN = {
  "/": ["index.html", "text/html"],
  "/app.js": ["app.js", "text/javascript"],
  "/stil.css": ["stil.css", "text/css"],
};
// Schützt vor fremden Domains, die auf 127.0.0.1 zeigen.
const HOSTS = new Set([`localhost:${port}`, `127.0.0.1:${port}`]);

createServer(async (req, res) => {
  const senden = (status, kopf, inhalt) => res.writeHead(status, { ...SICHERHEIT, ...kopf }).end(inhalt);
  try {
    if (!HOSTS.has(req.headers.host)) return senden(403, {}, "");
    const url = new URL(req.url, `http://${req.headers.host}`);
    if (url.pathname.startsWith("/api/")) {
      let body = "";
      for await (const stueck of req) {
        body += stueck;
        if (body.length > 10_000) return senden(413, {}, "");
      }
      const antwort = await api(
        new Request(url, { method: req.method, headers: req.headers, body: body || undefined }),
        { schluessel, abruf, demo }
      );
      return senden(antwort.status, Object.fromEntries(antwort.headers), await antwort.text());
    }
    const datei = DATEIEN[url.pathname];
    if (!datei) return senden(404, {}, "Nicht gefunden");
    const inhalt = await readFile(new URL(`seite/${datei[0]}`, import.meta.url));
    senden(200, { "Content-Type": `${datei[1]}; charset=utf-8`, "Cache-Control": "no-cache" }, inhalt);
  } catch (e) {
    console.error(e);
    if (!res.headersSent) senden(500, {}, "Fehler");
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`Firmenabfrage${demo ? " (Beispieldaten)" : ""}: http://localhost:${port}`);
});
