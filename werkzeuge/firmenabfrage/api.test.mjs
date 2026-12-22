import { test } from "node:test";
import assert from "node:assert/strict";
import { api, filterAnfrage } from "./api.mjs";
import worker from "./worker.mjs";

const ruf = (pfad, { kopf = { "X-Firmenabfrage": "1" }, antwort = () => Response.json({}), ...rest } = {}) => {
  const aufrufe = [];
  const abruf = async (url, o) => (aufrufe.push({ url, ...o }), antwort());
  return api(new Request(`http://localhost/api/${pfad}`, { headers: kopf, ...rest }), { schluessel: "geheim", abruf })
    .then((r) => ({ r, aufrufe }));
};

test("fremde Seiten und unbekannte Pfade erreichen OpenRegister nicht", async () => {
  for (const [pfad, o, status] of [
    ["firma/DE-HRB-X-1", { kopf: {} }, 403],
    ["firma/DE-HRB-X-1/loeschen", {}, 404],
    ["firma/DE-HRB-X-1/constructor", {}, 404],
    ["firma/a%2F..%2Fcredits", {}, 404],
    ["monitor", { method: "POST", body: "{}" }, 404],
    ["suche?q=a", {}, 400],
    ["filter", { method: "POST", body: "kein json" }, 400],
  ]) {
    const { r, aufrufe } = await ruf(pfad, o);
    assert.equal(r.status, status, pfad);
    assert.equal(aufrufe.length, 0, pfad);
  }
});

test("Firmenabruf sendet den Schlüssel nur an OpenRegister", async () => {
  const { r, aufrufe } = await ruf("firma/DE-HRB-F1103-267645/eigentuemer");
  assert.equal(aufrufe[0].url, "https://api.openregister.de/v1/company/DE-HRB-F1103-267645/owners?best_available=true");
  assert.equal(aufrufe[0].headers.Authorization, "Bearer geheim");
  assert.ok(!JSON.stringify([...r.headers, await r.text()]).includes("geheim"));
});

test("Fehler von OpenRegister werden verständlich weitergegeben", async () => {
  const { r } = await ruf("person/abc-1", { antwort: () => new Response("intern", { status: 402 }) });
  assert.equal(r.status, 402);
  assert.match((await r.json()).fehler, /bezahlten Tarif/);
});

test("Filter: Umsatz in Cent, Bereiche als Text, leere Suche abgelehnt", () => {
  const a = filterAnfrage({ ort: "Berlin", umsatzVon: "1.5", mitarbeiterBis: "50", nurAktive: true, seite: 2 });
  assert.deepEqual(a, {
    filters: [
      { field: "city", value: "Berlin" },
      { field: "estimated_employees", max: "50" },
      { field: "estimated_revenue", min: "150000000" },
      { field: "active", value: "true" },
    ],
    pagination: { page: 2, per_page: 20 },
  });
  assert.throws(() => filterAnfrage({ nurAktive: true }));
  assert.throws(() => filterAnfrage({ umsatzVon: "-1" }));
});

test("Worker bleibt ohne oder mit falschem Passwort geschlossen", async () => {
  const env = { ZUGANG_PASSWORT: "größe:1", ASSETS: { fetch: async () => new Response("ok") } };
  const mit = (p) => new Request("https://x.test/", { headers: { Authorization: `Basic ${Buffer.from(`saj:${p}`).toString("base64")}` } });
  assert.equal((await worker.fetch(mit(""), { ...env, ZUGANG_PASSWORT: "" })).status, 503);
  assert.equal((await worker.fetch(new Request("https://x.test/"), env)).status, 401);
  assert.equal((await worker.fetch(mit("falsch"), env)).status, 401);
  assert.equal((await worker.fetch(mit("größe:1"), env)).status, 200);
});
