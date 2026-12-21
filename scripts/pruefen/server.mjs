// Zeigt dist/ mit den Regeln aus dist/_headers, nur auf diesem Rechner erreichbar.
// Aufruf: node scripts/pruefen/server.mjs [port]
import { existsSync, readFileSync, statSync } from "node:fs";
import http from "node:http";
import { extname, resolve, sep } from "node:path";
import { gzipSync } from "node:zlib";

const root = resolve("dist");
const port = Number(process.argv[2] ?? 4393);
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};

const rules = [];
for (const line of readFileSync(`${root}/_headers`, "utf-8").split(/\r?\n/)) {
  if (!line.trim() || line.startsWith("#")) continue;
  if (line.startsWith(" ")) rules.at(-1).entries.push(line.trim());
  else rules.push({ pattern: line.trim(), entries: [] });
}

/** Wie bei Cloudflare: "*" am Ende passt auf alles dahinter, "! Name" nimmt einen Header zurück. */
function headersFor(path) {
  const headers = {};
  for (const { pattern, entries } of rules) {
    if (pattern.endsWith("*") ? !path.startsWith(pattern.slice(0, -1)) : path !== pattern) continue;
    for (const entry of entries) {
      if (entry.startsWith("! ")) {
        delete headers[entry.slice(2).toLowerCase()];
        continue;
      }
      const colon = entry.indexOf(":");
      const name = entry.slice(0, colon).toLowerCase();
      const value = entry.slice(colon + 1).trim();
      headers[name] = headers[name] ? `${headers[name]}, ${value}` : value;
    }
  }
  delete headers["strict-transport-security"];
  return headers;
}

http
  .createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    if (path === "/api/geo") {
      response.writeHead(200, { "content-type": "application/json" });
      return response.end('{"country":"DE"}');
    }
    let file = resolve(root, `.${path}`);
    if (existsSync(file) && statSync(file).isDirectory()) file = resolve(file, "index.html");
    const found = file.startsWith(root + sep) && existsSync(file);
    if (!found) file = resolve(root, "404.html");
    const type = TYPES[extname(file)] ?? "application/octet-stream";
    const zip = /html|java|css|svg|xml|plain/.test(type);
    const body = readFileSync(file);
    response.writeHead(found ? 200 : 404, { ...headersFor(path), "content-type": type, ...(zip && { "content-encoding": "gzip" }) });
    response.end(zip ? gzipSync(body) : body);
  })
  .listen(port, "127.0.0.1", () => console.log(`http://localhost:${port}`));
