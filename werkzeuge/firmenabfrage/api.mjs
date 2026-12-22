/**
 * Vermittler zwischen der Oberfläche und api.openregister.de.
 * Läuft unverändert in Node (server.mjs) und als Cloudflare Worker (worker.mjs).
 * Der Schlüssel bleibt hier und erreicht den Browser nie.
 */

const BASIS = "https://api.openregister.de";
const ID = /^[A-Za-z0-9][A-Za-z0-9._-]{2,99}$/;
const RECHTSFORMEN = new Set([
  "ag", "eg", "ek", "ev", "ewiv", "foreign", "foundation", "gbr", "ggmbh", "gmbh",
  "kg", "kgaa", "llp", "municipal", "ohg", "se", "ug",
]);

const FIRMA_TEILE = {
  // best_available: ohne diese Angabe antwortet die API bei AG und SE mit 404.
  eigentuemer: "/owners?best_available=true",
  beteiligungen: "/holdings",
  finanzen: "/financials",
  ubo: "/ubo",
};

const FEHLER = {
  400: "OpenRegister hat die Anfrage als ungültig abgelehnt.",
  401: "Der API-Schlüssel ist ungültig oder abgelaufen.",
  402: "Guthaben aufgebraucht, oder diese Abfrage braucht einen bezahlten Tarif.",
  403: "Dieser API-Schlüssel darf die Abfrage nicht ausführen.",
  404: "Dazu liegen bei OpenRegister keine Daten vor.",
  429: "Zu viele Anfragen. Bitte kurz warten.",
};

export function json(daten, status = 200) {
  return new Response(JSON.stringify(daten), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

const text = (wert, max = 200) => String(wert ?? "").trim().slice(0, max);

function bereich(feld, von, bis, faktor = 1) {
  const zahl = (w) => (w === "" || w == null ? null : Number(w));
  const min = zahl(von);
  const max = zahl(bis);
  if ([min, max].some((z) => z !== null && !(Number.isFinite(z) && z >= 0))) {
    throw new Error("Zahlenfelder dürfen nur positive Zahlen enthalten.");
  }
  if (min === null && max === null) return [];
  const filter = { field: feld };
  if (min !== null) filter.min = String(Math.round(min * faktor));
  if (max !== null) filter.max = String(Math.round(max * faktor));
  return [filter];
}

/** Übersetzt das Suchformular in den Anfragetext von POST /v1/search/company. */
export function filterAnfrage(f) {
  const filters = [];
  const name = text(f.name);
  if (text(f.ort)) filters.push({ field: "city", value: text(f.ort) });
  if (text(f.plz)) filters.push({ field: "zip", value: text(f.plz, 10) });
  if (RECHTSFORMEN.has(f.rechtsform)) filters.push({ field: "legal_form", value: f.rechtsform });
  if (text(f.branche)) filters.push({ field: "industry_codes", value: text(f.branche, 12) });
  if (text(f.zweck)) filters.push({ field: "purpose", keywords: [text(f.zweck)] });
  // estimated_*: gemeldeter Wert, sonst die Schätzung von OpenRegister.
  filters.push(...bereich("estimated_employees", f.mitarbeiterVon, f.mitarbeiterBis));
  // Eingabe in Mio. Euro, die API rechnet in Cent.
  filters.push(...bereich("estimated_revenue", f.umsatzVon, f.umsatzBis, 100_000_000));
  if (!name && !filters.length) throw new Error("Bitte mindestens ein Suchfeld ausfüllen.");
  if (f.nurAktive) filters.push({ field: "active", value: "true" });
  const seite = Math.min(Math.max(Math.trunc(Number(f.seite)) || 1, 1), 1000);
  return {
    ...(name && { query: { value: name } }),
    filters,
    pagination: { page: seite, per_page: 20 },
  };
}

/** Ordnet eine Adresse der Oberfläche einem Endpunkt zu. Alles andere bleibt gesperrt. */
async function ziel(request, url) {
  const [art, id, teil, rest] = url.pathname.slice("/api/".length).split("/");
  if (request.method === "POST") {
    if (art !== "filter" || id !== undefined) return null;
    const eingabe = await request.json().catch(() => null);
    if (!eingabe || typeof eingabe !== "object") throw new Error("Ungültige Anfrage.");
    return { pfad: "/v1/search/company", body: filterAnfrage(eingabe) };
  }
  if (request.method !== "GET" || rest !== undefined) return null;
  if (art === "guthaben" && id === undefined) return { pfad: "/v1/credits" };
  if (art === "suche" && id === undefined) {
    const q = text(url.searchParams.get("q"));
    if (q.length < 2) throw new Error("Bitte mindestens zwei Zeichen eingeben.");
    return { pfad: `/v1/autocomplete/company?query=${encodeURIComponent(q)}` };
  }
  if (!ID.test(id ?? "")) return null;
  if (art === "firma") {
    if (teil === undefined) return { pfad: `/v1/company/${id}` };
    return Object.hasOwn(FIRMA_TEILE, teil)
      ? { pfad: `/v1/company/${id}${FIRMA_TEILE[teil]}` }
      : null;
  }
  if (art === "person") {
    if (teil === undefined) return { pfad: `/v1/person/${id}` };
    return teil === "beteiligungen" ? { pfad: `/v1/person/${id}/holdings` } : null;
  }
  if (art === "dokument" && teil === undefined) return { pfad: `/v1/document/${id}` };
  return null;
}

/**
 * @param {Request} request
 * @param {{schluessel?: string, abruf?: typeof fetch, demo?: boolean}} optionen
 */
export async function api(request, { schluessel, abruf = fetch, demo = false }) {
  // Fremde Seiten können diesen Header nicht ohne CORS-Freigabe setzen und
  // damit auch kein Guthaben verbrauchen.
  if (request.headers.get("X-Firmenabfrage") !== "1") return json({ fehler: "Nicht erlaubt." }, 403);

  let anfrage;
  try {
    anfrage = await ziel(request, new URL(request.url));
  } catch (e) {
    return json({ fehler: e.message }, 400);
  }
  if (!anfrage) return json({ fehler: "Unbekannte Abfrage." }, 404);
  if (!schluessel && !demo) {
    return json({ fehler: "Es ist kein API-Schlüssel hinterlegt (OPENREGISTER_API_KEY)." }, 503);
  }

  let antwort;
  try {
    antwort = await abruf(BASIS + anfrage.pfad, {
      method: anfrage.body ? "POST" : "GET",
      headers: {
        Authorization: `Bearer ${schluessel}`,
        ...(anfrage.body && { "Content-Type": "application/json" }),
      },
      body: anfrage.body && JSON.stringify(anfrage.body),
      signal: AbortSignal.timeout(60_000),
    });
    if (antwort.ok) {
      const daten = await antwort.json();
      return json(demo ? { ...daten, demo: true } : daten);
    }
  } catch (e) {
    console.error("OpenRegister nicht erreichbar:", e.name);
    return json({ fehler: "OpenRegister antwortet gerade nicht." }, 502);
  }
  console.error("OpenRegister-Fehler", antwort.status, antwort.headers.get("x-request-id") ?? "");
  return json(
    { fehler: FEHLER[antwort.status] ?? "OpenRegister meldet einen Fehler." },
    antwort.status >= 500 ? 502 : antwort.status
  );
}

export const SICHERHEIT = {
  "Content-Security-Policy":
    "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src data:; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Robots-Tag": "noindex, nofollow",
};
