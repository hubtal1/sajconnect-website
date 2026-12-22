const RECHTSFORMEN = {
  gmbh: "GmbH", ug: "UG", ag: "AG", kg: "KG", ohg: "OHG", ek: "e. K.", gbr: "GbR", ggmbh: "gGmbH",
  se: "SE", kgaa: "KGaA", eg: "eG", ev: "e. V.", foundation: "Stiftung", ewiv: "EWIV", llp: "LLP",
  municipal: "Kommunal", foreign: "Ausländisch",
};
const STATUS = { active: "Aktiv", inactive: "Nicht mehr aktiv", liquidation: "In Liquidation" };
const DOKUMENTE = { articles_of_association: "Gesellschaftsvertrag", sample_protocol: "Musterprotokoll", shareholder_list: "Gesellschafterliste" };
const VERTRAUEN = { high: "eng", medium: "mittel", low: "weit" };
const INSOLVENZ = {
  preliminary: "vorläufiges Verfahren", opened: "eröffnet", rejected_no_assets: "mangels Masse abgewiesen",
  mass_insufficient: "masseunzulänglich", plan_supervised: "Insolvenzplan überwacht", lifted: "aufgehoben", discontinued: "eingestellt",
};
const BEZIEHUNG = { shareholder: "Gesellschafter", stockholder: "Aktionär", limited_partner: "Kommanditist", general_partner: "Komplementär" };

const $ = (id) => document.getElementById(id);
const inhalt = $("inhalt");
const formular = $("suche");

/* ---------- Bausteine ---------- */

// Texte landen immer als Textknoten im Dokument, nie als HTML.
function bau(el, eigenschaften, kinder) {
  for (const [k, v] of Object.entries(eigenschaften ?? {})) {
    if (v == null || v === false) continue;
    if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : v);
  }
  el.append(...kinder.flat(Infinity).filter((k) => k != null && k !== false));
  return el;
}
const h = (name, e, ...k) => bau(document.createElement(name), e, k);
const s = (name, e, ...k) => bau(document.createElementNS("http://www.w3.org/2000/svg", name), e, k);

const datum = (d) => (d ? String(d).slice(0, 10).split("-").reverse().join(".") : "");
const zahl = (n, o) => (n == null ? "–" : new Intl.NumberFormat("de-DE", o).format(n));
const euro = (cent) => (cent == null ? "–" : zahl(cent / 100, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }));
const euroKurz = (cent) => zahl(cent / 100, { style: "currency", currency: "EUR", notation: "compact", maximumFractionDigits: 1 });
const prozent = (p) => (p == null ? "–" : `${zahl(p, { maximumFractionDigits: 2 })} %`);
const register = (r) => [r.register_court, r.register_type, r.register_number].filter(Boolean).join(" ");
const istFirmenId = (id) => /^[A-Z]{2}-/.test(id ?? "");
const zielVon = (id) => (id ? `#/${istFirmenId(id) ? "firma" : "person"}/${encodeURIComponent(id)}` : null);
const verweis = (id, name) => (id ? h("a", { href: zielVon(id) }, name) : name);

function sichereAdresse(adresse) {
  try {
    const url = new URL(/^https?:/i.test(adresse) ? adresse : `https://${adresse}`);
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}
const extern = (adresse) => {
  const href = adresse && sichereAdresse(adresse);
  return href ? h("a", { href, target: "_blank", rel: "noopener noreferrer" }, adresse) : adresse;
};

const abschnitt = (titel, ...k) => h("section", null, h("h2", null, titel), ...k);
const liste = (paare) => h("dl", null, paare.filter(([, w]) => w != null && w !== "").map(([n, w]) => [h("dt", null, n), h("dd", null, w)]));
const fehlertext = (e) => h("p", { class: "fehler", role: "alert" }, e.message);

/** spalten: [Titel, Zugriff, istZahl] */
function tabelle(spalten, zeilen, frueher = () => false) {
  const klasse = (z) => (z ? "zahl" : null);
  return h("div", { class: "rolle" }, h("table", null,
    h("thead", null, h("tr", null, spalten.map(([t, , z]) => h("th", { class: klasse(z), scope: "col" }, t)))),
    h("tbody", null, zeilen.map((r) => h("tr", { class: frueher(r) && "frueher" }, spalten.map(([, f, z]) => h("td", { class: klasse(z) }, f(r) ?? "")))))));
}

/* ---------- Abrufe ---------- */

// Ergebnisse gelten für die geöffnete Seite, damit Zurückblättern nichts kostet.
const speicher = new Map();
function hole(pfad, body) {
  const schluessel = pfad + (body ? JSON.stringify(body) : "");
  if (!speicher.has(schluessel)) {
    const lauf = (async () => {
      const r = await fetch(`/api/${pfad}`, {
        method: body ? "POST" : "GET",
        headers: { "X-Firmenabfrage": "1", ...(body && { "Content-Type": "application/json" }) },
        body: body && JSON.stringify(body),
      }).catch(() => { throw new Error("Keine Verbindung zum Server."); });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.fehler ?? "Unbekannter Fehler.");
      if (d.demo) $("demo").hidden = false;
      return d;
    })();
    speicher.set(schluessel, lauf);
    lauf.catch(() => speicher.delete(schluessel));
    if (pfad !== "guthaben") lauf.then(guthaben, () => {});
  }
  return speicher.get(schluessel);
}

async function guthaben() {
  speicher.delete("guthaben");
  try {
    const g = await hole("guthaben");
    $("guthaben").textContent = `${zahl(g.remaining_credits)} Credits übrig`;
  } catch {
    $("guthaben").textContent = "";
  }
}

/** Kostenpflichtigen Teil erst auf Knopfdruck laden. */
function nachladen(text, credits, pfad, zeigen) {
  const kasten = h("div");
  const knopf = h("button", { type: "button", onclick: async () => {
    knopf.disabled = true;
    kasten.querySelector(".fehler")?.remove();
    try {
      const daten = await hole(pfad);
      kasten.replaceChildren(zeigen(daten));
    } catch (e) {
      knopf.disabled = false;
      kasten.append(fehlertext(e));
    }
  } }, `${text} `, h("small", null, `${credits} Credits`));
  kasten.append(knopf);
  return kasten;
}

/* ---------- Diagramme ---------- */

function saeulen(titel, werte, format, kurz) {
  const daten = werte.filter((w) => w.wert != null).sort((a, b) => a.datum.localeCompare(b.datum)).slice(-8);
  if (daten.length < 2) return null;
  const B = 320, H = 170, oben = 26, unten = 24;
  const max = Math.max(0, ...daten.map((d) => d.wert));
  const min = Math.min(0, ...daten.map((d) => d.wert));
  // Unter negativen Säulen bleibt Platz für den Wert.
  const fuss = min < 0 ? 16 : 0;
  const y = (w) => oben + ((max - w) / (max - min || 1)) * (H - oben - unten - fuss);
  const feld = B / daten.length;
  const breite = Math.min(24, feld * 0.6);
  const tipp = h("span", { class: "tipp", "aria-hidden": "true" });
  const jahr = (d) => d.datum.slice(0, 4);
  const pfad = (x, w) => {
    const null0 = y(0), ende = y(w), r = Math.min(4, Math.abs(null0 - ende)), v = w >= 0 ? 1 : -1;
    return `M${x} ${null0}V${ende + r * v}Q${x} ${ende} ${x + r} ${ende}H${x + breite - r}Q${x + breite} ${ende} ${x + breite} ${ende + r * v}V${null0}Z`;
  };
  return h("div", { class: "diagramm" }, h("h3", null, titel), tipp,
    s("svg", { viewBox: `0 0 ${B} ${H}`, role: "group", "aria-label": titel },
      s("line", { class: "achse", x1: 0, x2: B, y1: y(0), y2: y(0) }),
      daten.map((d, i) => {
        const mitte = feld * (i + 0.5);
        const an = () => { tipp.textContent = `${jahr(d)}: ${format(d.wert)}`; };
        const aus = () => { tipp.textContent = ""; };
        return s("g", { class: "saeule", tabindex: 0, role: "img", "aria-label": `${jahr(d)}: ${format(d.wert)}`, onpointerenter: an, onpointerleave: aus, onfocus: an, onblur: aus },
          s("rect", { class: "treffflaeche", x: feld * i, y: 0, width: feld, height: H }),
          s("path", { class: "balken", d: pfad(mitte - breite / 2, d.wert) }),
          i === daten.length - 1 && s("text", { class: "wert", x: Math.min(mitte, B - 32), y: d.wert < 0 ? y(d.wert) + 14 : y(d.wert) - 7, "text-anchor": "middle" }, kurz(d.wert)),
          s("text", { x: mitte, y: H - 5, "text-anchor": "middle" }, jahr(d)));
      })));
}

function kennzahlen(indikatoren, mehr) {
  if (!indikatoren?.length) return h("p", { class: "leise" }, "Keine veröffentlichten Kennzahlen.");
  const reihe = (feld) => indikatoren.map((i) => ({ datum: i.date, wert: i[feld] }));
  const geld = (t, f) => saeulen(t, reihe(f), euro, euroKurz);
  const felder = [["Umsatz", "revenue"], ["Ergebnis", "net_income"], ["Bilanzsumme", "balance_sheet_total"], ["Eigenkapital", "equity"], ["Verbindlichkeiten", "liabilities"], ["Liquide Mittel", "cash"],
    ...(mehr ? [["EBITDA", "ebitda"], ["EBIT", "ebit"], ["Rohergebnis", "gross_profit"], ["Anlagevermögen", "fixed_assets"], ["Umlaufvermögen", "current_assets"], ["Bankschulden", "bank_debt"], ["Personalaufwand", "salaries"], ["Materialaufwand", "materials"], ["Steuern", "taxes"]] : [])]
    .filter(([, f]) => indikatoren.some((i) => i[f] != null));
  const jahre = [...indikatoren].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8);
  const zeilen = [...felder.map(([n, f]) => ({ n, w: (i) => euro(i[f]) })), { n: "Mitarbeiter", w: (i) => zahl(i.employees) }];
  return h("div", null,
    h("div", { class: "diagramme" }, geld("Umsatz", "revenue"), geld("Ergebnis", "net_income"), geld("Bilanzsumme", "balance_sheet_total"), geld("Eigenkapital", "equity"),
      saeulen("Mitarbeiter", reihe("employees"), zahl, zahl)),
    tabelle([["Stichtag", (z) => z.n], ...jahre.map((i) => [datum(i.date) + (i.short_year ? " (Rumpfjahr)" : ""), (z) => z.w(i), true])], zeilen));
}

function schaetzungen(e) {
  const zeilen = [["Umsatz", e?.revenue, euro], ["EBITDA", e?.ebitda, euro], ["Mitarbeiter", e?.employees, (n) => zahl(n)]].filter(([, w]) => w);
  return zeilen.length ? h("div", null, h("h3", null, "Schätzungen von OpenRegister"),
    h("p", { class: "leise" }, "Nicht veröffentlicht, sondern berechnet. Der wahre Wert liegt mit 80 % Wahrscheinlichkeit in der Spanne."),
    tabelle([["Größe", (z) => z[0]], ["Schätzung", (z) => z[2](z[1].value), true], ["Spanne", (z) => `${z[2](z[1].min)} bis ${z[2](z[1].max)}`, true], ["Streuung", (z) => VERTRAUEN[z[1].confidence]], ["Stichtag", (z) => datum(z[1].date)]], zeilen)) : null;
}

/** Eigentümer links, Firma in der Mitte, Leitung und Beteiligungen rechts. */
function netz(firma, eigentuemer, beteiligungen) {
  const HOECHSTENS = 12;
  const links = eigentuemer.map((o) => ({ id: o.id, name: o.name, info: prozent(o.percentage_share) }));
  const rechts = [
    ...firma.representation.filter((r) => !r.end_date).map((r) => ({ id: r.id, name: r.name, info: r.role_detail?.label_de_short ?? r.role })),
    ...beteiligungen.filter((b) => !b.end).map((b) => ({ id: b.company_id, name: b.name, info: `hält ${prozent(b.percentage_share)}` })),
  ];
  const fehlt = Math.max(0, links.length - HOECHSTENS) + Math.max(0, rechts.length - HOECHSTENS);
  const L = links.slice(0, HOECHSTENS), R = rechts.slice(0, HOECHSTENS);
  const BR = 250, HO = 52, hoehe = Math.max(L.length, R.length, 1) * 68 + 16;
  const kurz = (t) => (t.length > 32 ? `${t.slice(0, 31)}…` : t);
  const yVon = (i, n) => (hoehe / n) * (i + 0.5);
  const kasten = (k, x, y, klasse) => {
    const href = zielVon(k.id);
    return s(href && klasse !== "mitte" ? "a" : "g", { class: `knoten ${klasse}`, href: klasse !== "mitte" && href, transform: `translate(${x} ${y - HO / 2})` },
      s("title", null, `${k.name}, ${k.info}`), s("rect", { width: BR, height: HO, rx: 4 }),
      s("text", { x: 12, y: 21 }, kurz(k.name)), s("text", { x: 12, y: 40 }, k.info));
  };
  const kante = (x1, y1, x2, y2) => s("path", { class: "kante", d: `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}` });
  const m = hoehe / 2;
  return h("div", { class: "netz" }, h("div", { class: "rolle", tabindex: 0, role: "group", "aria-label": "Netzwerk der Firma" },
    s("svg", { viewBox: `0 0 950 ${hoehe}` },
      L.map((_, i) => kante(BR, yVon(i, L.length), 350, m)), R.map((_, i) => kante(600, m, 700, yVon(i, R.length))),
      L.map((k, i) => kasten(k, 0, yVon(i, L.length), "")), R.map((k, i) => kasten(k, 700, yVon(i, R.length), "")),
      kasten({ name: firma.name.name, info: STATUS[firma.status] ?? "" }, 350, m, "mitte"))),
    h("p", { class: "leise" }, "Links die Eigentümer, rechts Leitung und Beteiligungen. Ein Klick öffnet den Eintrag (10 Credits).",
      fehlt > 0 && ` ${fehlt} weitere stehen in den Tabellen.`));
}

/* ---------- Ansichten ---------- */

const trefferliste = (treffer) => h("ul", { class: "treffer" }, treffer.map((t) => h("li", null, h("a", { href: zielVon(t.company_id) },
  h("strong", null, t.name),
  h("span", null, [RECHTSFORMEN[t.legal_form], t.address?.city, register(t), t.active ? null : "nicht mehr aktiv"].filter(Boolean).join(" · "))))));

const zeitraum = (von, bis) => (bis ? `${datum(von) || "?"} bis ${datum(bis)}` : von ? `seit ${datum(von)}` : "");
const beteiligungstabelle = (b) => b.length ? tabelle([["Firma", (x) => verweis(x.company_id, x.name)], ["Anteil", (x) => prozent(x.percentage_share), true], ["Art", (x) => BEZIEHUNG[x.relation_type]], ["Zeitraum", (x) => zeitraum(x.start, x.end)]], b, (x) => x.end)
  : h("p", null, "Keine Beteiligungen gefunden.");

function firmenseite(f, id) {
  const v = [...f.representation].sort((a, b) => Boolean(a.end_date) - Boolean(b.end_date));
  const stand = {};
  const zahlen = h("div", null, kennzahlen(f.indicators));
  const netzplatz = h("div", null, h("p", { class: "leise" }, "Erscheint, sobald Eigentümer oder Beteiligungen geladen sind."));
  const netzNeu = () => netzplatz.replaceChildren(netz(f, stand.owners ?? [], stand.holdings ?? []));
  const pfad = `firma/${encodeURIComponent(id)}`;
  const branchen = f.industry_codes?.WZ2025 ?? [];
  const umwandlung = [[f.merged_into, "Verschmolzen auf"], [f.profit_transfer_agreement, "Gewinnabführung an"], ...(f.acquisitions ?? []).map((a) => [a, "Übernommen"]), ...(f.asset_spin_offs ?? []).map((a) => [a, "Ausgegliedert an"])].filter(([a]) => a);
  const historie = [
    ...(f.names ?? []).map((n) => [n.start_date, "Name", n.name]),
    ...(f.addresses ?? []).map((a) => [a.start_date, "Adresse", a.formatted_value]),
    ...(f.capitals ?? []).map((c) => [c.start_date, "Kapital", zahl(c.amount, { style: "currency", currency: c.currency })]),
    ...(f.registers ?? []).map((r) => [r.start_date, "Register", register(r)]),
    ...umwandlung.map(([a, t]) => [a.registration_date, t, verweis(a.company_id, a.name)]),
  ].sort((a, b) => String(b[0] ?? "").localeCompare(String(a[0] ?? "")));

  return [
    h("h1", null, f.name.name),
    h("p", null, h("span", { class: `status ${f.status === "active" ? "aktiv" : "weg"}` }, STATUS[f.status] ?? f.status), ` · ${register(f.register)}`),
    f.insolvencies?.length ? abschnitt("Insolvenzverfahren", tabelle([["Aktenzeichen", (i) => i.case_number], ["Gericht", (i) => i.court], ["Stand", (i) => INSOLVENZ[i.current_status] ?? "unbekannt"], ["Eröffnet", (i) => datum(i.opened_at)], ["Beendet", (i) => datum(i.closed_at)]], f.insolvencies, (i) => i.closed_at)) : null,
    abschnitt("Stammdaten", liste([
      ["Adresse", f.address?.formatted_value], ["Rechtsform", RECHTSFORMEN[f.legal_form] ?? f.legal_form],
      ["Eingetragen", datum(f.incorporated_at)], ["Gelöscht", datum(f.terminated_at)],
      ["Kapital", f.capital && zahl(f.capital.amount, { style: "currency", currency: f.capital.currency })],
      ["Zweck", f.purpose?.purpose],
      ["Branche", branchen.length ? branchen.map((b) => h("div", null, `${b.code} ${b.label_de}`)) : null],
      ["Website", extern(f.contact?.website_url)], ["E-Mail", f.contact?.email], ["Telefon", f.contact?.phone],
      ["USt-IdNr.", f.contact?.vat_id], ["LEI", f.lei], ["Vertretungsregel", f.representation_rule],
    ])),
    abschnitt("Netzwerk", netzplatz),
    abschnitt("Leitung", v.length ? tabelle([["Name", (r) => verweis(r.id, r.name)], ["Rolle", (r) => r.role_detail?.label_de ?? r.role], ["Zeitraum", (r) => zeitraum(r.start_date, r.end_date)]], v, (r) => r.end_date) : h("p", null, "Keine Angaben.")),
    abschnitt("Eigentümer", nachladen("Eigentümer laden", 10, `${pfad}/eigentuemer`, (d) => {
      stand.owners = d.owners; netzNeu();
      return h("div", null, d.best_available && h("p", { class: "leise" }, "Aus Registerdokumenten abgeleitet, möglicherweise nicht aktuell."),
        d.owners.length ? tabelle([["Name", (o) => verweis(o.id, o.name)], ["Ort", (o) => (o.natural_person ?? o.legal_person)?.city], ["Anteil", (o) => prozent(o.percentage_share), true], ["Nennwert", (o) => zahl(o.nominal_share, { style: "currency", currency: "EUR" }), true]], d.owners) : h("p", null, "Keine Eigentümer gefunden."));
    })),
    abschnitt("Wirtschaftlich Berechtigte", h("p", { class: "leise" }, "Von OpenRegister aus den Beteiligungen berechnet, kein Auszug aus dem Transparenzregister."),
      nachladen("Berechtigte laden", 25, `${pfad}/ubo`, (d) => d.ubos.length ? tabelle([["Name", (u) => verweis(u.id, u.name)], ["Anteil", (u) => prozent(u.percentage_share), true], ...(d.ubos.some((u) => u.max_percentage_share != null) ? [["Höchstens", (u) => prozent(u.max_percentage_share), true]] : [])], d.ubos) : h("p", null, "Keine gefunden."))),
    abschnitt("Beteiligungen", nachladen("Beteiligungen laden", 10, `${pfad}/beteiligungen`, (d) => {
      stand.holdings = d.holdings; netzNeu();
      return beteiligungstabelle(d.holdings);
    })),
    abschnitt("Kennzahlen", zahlen, schaetzungen(f.estimates),
      f.indicators.length > 0 && nachladen("Mehr Bilanzdaten laden", 10, `${pfad}/finanzen`, (d) => {
        zahlen.replaceChildren(kennzahlen(d.indicators, true));
        return h("p", { class: "leise" }, "Die Tabelle oben enthält jetzt alle Bilanzdaten.");
      })),
    f.documents?.length ? abschnitt("Dokumente", tabelle([["Dokument", (d) => DOKUMENTE[d.type] ?? d.type], ["Datum", (d) => datum(d.date)], ["", (d) => nachladen("Abrufen", 10, `dokument/${encodeURIComponent(d.id)}`, (x) => {
      const href = sichereAdresse(x.url ?? "");
      return href ? h("a", { href, target: "_blank", rel: "noopener noreferrer" }, "Öffnen") : h("span", null, "Nicht verfügbar");
    })]], [...f.documents].sort((a, b) => b.date.localeCompare(a.date)))) : null,
    historie.length ? abschnitt("Verlauf", tabelle([["Ab", (z) => datum(z[0])], ["Art", (z) => z[1]], ["Eintrag", (z) => z[2]]], historie)) : null,
  ];
}

function personenseite(p, id) {
  const aemter = [...p.management_positions].sort((a, b) => Boolean(a.end_date) - Boolean(b.end_date));
  return [
    h("h1", null, `${p.first_name} ${p.last_name}`),
    h("p", { class: "leise" }, [p.city, p.date_of_birth && `geb. ${datum(p.date_of_birth)}`].filter(Boolean).join(" · ")),
    abschnitt("Ämter", aemter.length ? tabelle([["Firma", (a) => verweis(a.register_id, a.company_name)], ["Rolle", (a) => a.role_detail?.label_de ?? a.role], ["Zeitraum", (a) => zeitraum(a.start_date, a.end_date)]], aemter, (a) => a.end_date) : h("p", null, "Keine Ämter gefunden.")),
    abschnitt("Beteiligungen", nachladen("Beteiligungen laden", 10, `person/${encodeURIComponent(id)}/beteiligungen`, (d) => beteiligungstabelle(d.holdings))),
  ];
}

/* ---------- Ablauf ---------- */

let laufend = 0;
async function zeige(laden, darstellen) {
  const nr = ++laufend;
  inhalt.replaceChildren(h("p", { class: "leise" }, "Wird geladen …"));
  let teile;
  try {
    teile = darstellen(await laden());
  } catch (e) {
    teile = [fehlertext(e)];
  }
  // Eine langsame ältere Antwort darf die neuere Ansicht nicht überschreiben.
  if (nr === laufend) inhalt.replaceChildren(...[teile].flat().filter(Boolean));
}

const LEER = [h("p", { class: "leise" }, "Firma suchen und öffnen. Eine Suche nach dem Namen kostet 1 Credit, mit Filtern 10, ein Firmenprofil 10. Alles Weitere lädst du einzeln nach.")];

function filterstand() {
  const f = Object.fromEntries(new FormData(formular));
  f.nurAktive = Boolean(f.nurAktive);
  const { name, nurAktive, ...rest } = f;
  return { f, aktiv: $("filter").open && Object.values(rest).some((w) => w.trim()) };
}
const knopfpreis = () => { $("suchknopf").querySelector("small").textContent = filterstand().aktiv ? "10 Credits" : "1 Credit"; };

function sucheMitFiltern(f, seite) {
  return zeige(() => hole("filter", { ...f, seite }), (d) => {
    const p = d.pagination;
    return [
      h("p", null, `${zahl(p.total_results)} Treffer`), trefferliste(d.results),
      p.total_pages > 1 && h("div", { class: "knoepfe" },
        p.page > 1 && h("button", { type: "button", onclick: () => sucheMitFiltern(f, p.page - 1) }, "Zurück"),
        h("p", null, `Seite ${p.page} von ${zahl(p.total_pages)}`),
        p.page < p.total_pages && h("button", { type: "button", onclick: () => sucheMitFiltern(f, p.page + 1) }, "Weiter ", h("small", null, "10 Credits"))),
    ];
  });
}

let letzteSuche = () => inhalt.replaceChildren(...LEER);
function route() {
  const [, art, roh] = location.hash.split("/");
  let id = "";
  try { id = decodeURIComponent(roh ?? ""); } catch { /* kaputte Adresse, zeigt die Startansicht */ }
  document.title = "Firmenabfrage";
  if (art === "firma" && id) {
    zeige(() => hole(`firma/${encodeURIComponent(id)}`), (f) => { document.title = `${f.name.name} | Firmenabfrage`; return firmenseite(f, id); });
  } else if (art === "person" && id) {
    zeige(() => hole(`person/${encodeURIComponent(id)}`), (p) => personenseite(p, id));
  } else {
    laufend++;
    letzteSuche();
  }
  if (id) scrollTo(0, 0);
}

formular.addEventListener("submit", (e) => {
  e.preventDefault();
  const { f, aktiv } = filterstand();
  letzteSuche = aktiv
    ? () => sucheMitFiltern(f, 1)
    : () => zeige(() => hole(`suche?q=${encodeURIComponent(f.name.trim())}`), (d) => d.results.length ? trefferliste(d.results) : h("p", null, "Keine Firma gefunden."));
  if (location.hash && location.hash !== "#/") location.hash = "#/";
  else letzteSuche();
});
formular.addEventListener("input", knopfpreis);
$("filter").addEventListener("toggle", knopfpreis);
formular.elements.rechtsform.append(h("option", { value: "" }, "Alle"), ...Object.entries(RECHTSFORMEN).map(([w, t]) => h("option", { value: w }, t)));
addEventListener("hashchange", route);
guthaben();
route();
