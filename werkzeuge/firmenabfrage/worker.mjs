/**
 * Firmenabfrage als eigener Cloudflare Worker, getrennt von der Website.
 * Secrets: OPENREGISTER_API_KEY und ZUGANG_PASSWORT. Ohne Passwort bleibt alles gesperrt.
 */
import { api, SICHERHEIT } from "./api.mjs";

const hash = async (s) =>
  new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));

async function erlaubt(request, passwort) {
  const [art, wert] = (request.headers.get("Authorization") ?? "").split(" ");
  if (art !== "Basic" || !wert) return false;
  let klartext;
  try {
    klartext = new TextDecoder().decode(Uint8Array.from(atob(wert), (z) => z.charCodeAt(0)));
  } catch {
    return false;
  }
  // Hashes vergleichen, damit die Dauer nichts über das Passwort verrät.
  const [a, b] = await Promise.all([hash(klartext.slice(klartext.indexOf(":") + 1)), hash(passwort)]);
  return a.reduce((summe, byte, i) => summe | (byte ^ b[i]), 0) === 0;
}

export default {
  async fetch(request, env) {
    if (!env.ZUGANG_PASSWORT) return new Response("ZUGANG_PASSWORT fehlt.", { status: 503 });
    if (!(await erlaubt(request, env.ZUGANG_PASSWORT))) {
      return new Response("Anmeldung nötig.", {
        status: 401,
        headers: { "WWW-Authenticate": 'Basic realm="Firmenabfrage", charset="UTF-8"' },
      });
    }
    const antwort = new URL(request.url).pathname.startsWith("/api/")
      ? await api(request, { schluessel: env.OPENREGISTER_API_KEY })
      : await env.ASSETS.fetch(request);
    const kopf = new Headers(antwort.headers);
    for (const [name, wert] of Object.entries(SICHERHEIT)) kopf.set(name, wert);
    return new Response(antwort.body, { status: antwort.status, headers: kopf });
  },
};
