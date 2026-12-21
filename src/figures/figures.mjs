import { createHash } from "node:crypto";

/**
 * Grafiken für Beiträge, eingefügt über [[grafik:name]] (siehe remark.mjs).
 * Reines HTML mit den Klassen .fig-* aus global.css: folgt hell/dunkel und bleibt für
 * Suchmaschinen und Screenreader lesbarer Text.
 */

const figure = (title, body, note) =>
  `<figure class="fig"><figcaption class="fig-title">${title}</figcaption>${body}${note ? `<p class="fig-note">${note}</p>` : ""}</figure>`;

/* ---------- Gebühr für lokale Frequenzen (BGebV-FreqZut, B.0.10) ---------- */

const BASE_FEE = 1000;
const fee = ({ mhz, years, builtUp = 0, other = 0 }) => BASE_FEE + mhz * years * 5 * (6 * builtUp + other);
const FEE_CASES = [
  { mhz: 100, years: 10, builtUp: 0.5 },
  { mhz: 100, years: 10, other: 0.5 },
  { mhz: 50, years: 5, builtUp: 0.2 },
];
const FEE_TEXT = {
  de: {
    title: "Was die Zuteilung kostet: drei Beispiele",
    base: "Grundbetrag, immer 1.000 €",
    variable: "Anteil für Bandbreite, Laufzeit und Fläche",
    builtUp: "Siedlungs- und Verkehrsfläche",
    other: "übrige Fläche",
    years: "Jahre",
    note: "Einmalige Gebühr nach der Gebührenverordnung für Frequenzzuteilungen (BGebV-FreqZut). Die ersten beiden Fälle unterscheiden sich nur in der Art der Fläche.",
    number: "de-DE",
  },
  en: {
    title: "What the licence costs: three examples",
    base: "Base amount, always €1,000",
    variable: "Share for bandwidth, duration and area",
    builtUp: "settlement and transport land",
    other: "other land",
    years: "years",
    note: "One-off fee under the German spectrum fee ordinance (BGebV-FreqZut). The first two cases differ only in the type of land.",
    number: "en-US",
  },
  "pt-br": {
    title: "Quanto custa a autorização: três exemplos",
    base: "Valor básico, sempre 1.000 €",
    variable: "Parcela de largura de banda, duração e área",
    builtUp: "de área urbanizada e de transporte",
    other: "de outras áreas",
    years: "anos",
    note: "Taxa única conforme o regulamento alemão de taxas de espectro (BGebV-FreqZut). Os dois primeiros casos diferem apenas no tipo de área.",
    number: "pt-BR",
  },
};

function gebuehr(locale) {
  const text = FEE_TEXT[locale];
  const euro = (value) => {
    const digits = value.toLocaleString(text.number, { maximumFractionDigits: 0, useGrouping: "always" });
    return locale === "en" ? `€${digits}` : `${digits} €`;
  };
  const max = Math.max(...FEE_CASES.map(fee));
  const rows = FEE_CASES.map((item) => {
    const total = fee(item);
    const area = `${(item.builtUp ?? item.other).toLocaleString(text.number)} km² ${item.builtUp ? text.builtUp : text.other}`;
    return `<li><p class="fig-bar-label">${item.mhz} MHz, ${item.years} ${text.years}, ${area}</p><div class="fig-bar-row"><div class="fig-bar" style="width:calc((100% - 6rem) * ${(total / max).toFixed(4)})"><span class="fig-bar-a" style="flex-grow:${BASE_FEE}"></span><span class="fig-bar-b" style="flex-grow:${total - BASE_FEE}"></span></div><strong>${euro(total)}</strong></div></li>`;
  }).join("");
  return figure(
    text.title,
    `<ul class="fig-legend"><li><span class="fig-key fig-bar-a"></span>${text.base}</li><li><span class="fig-key fig-bar-b"></span>${text.variable}</li></ul><ul class="fig-bars">${rows}</ul>`,
    text.note,
  );
}

/* ---------- Bausteine: Stufen, Schritte, Gegenüberstellung ---------- */

const list = (items, render) => items.map(render).join("");

const steps = ({ title, items, note }) =>
  figure(title, `<ol class="fig-steps">${list(items, ([head, body]) => `<li><strong>${head}</strong><span>${body}</span></li>`)}</ol>`, note);

const tiers = ({ title, items, note }) =>
  figure(
    title,
    `<ol class="fig-tiers">${list(items, ([head, who, rule]) => `<li><strong>${head}</strong><span>${who}</span><span>${rule}</span></li>`)}</ol>`,
    note,
  );

const columns = ({ title, items, note }) =>
  figure(
    title,
    `<div class="fig-columns">${list(
      items,
      ([head, rows, result]) =>
        `<div><p class="fig-columns-head">${head}</p><ul>${list(rows, (row) => `<li>${row}</li>`)}</ul>${result ? `<p class="fig-columns-result">${result}</p>` : ""}</div>`,
    )}</div>`,
    note,
  );

const FIGURES = {
  gebuehr: { de: gebuehr, en: gebuehr, "pt-br": gebuehr },

  "cbrs-stufen": {
    de: () =>
      tiers({
        title: "Die drei Stufen von CBRS: Wer Vorrang hat",
        items: [
          ["1. Bestandsnutzer", "Marineradar und Satelliten-Bodenstationen", "Vorrang vor allen anderen"],
          ["2. Priority Access (PAL)", "Lizenz je County, zehn Jahre, 3.550 bis 3.650 MHz", "Geschützt vor GAA, weicht Bestandsnutzern"],
          ["3. General Authorized Access (GAA)", "Die meisten Unternehmensnetze, 3.550 bis 3.700 MHz", "Ohne eigene Lizenz und ohne Schutz vor Störungen"],
        ],
        note: "Welche Kanäle und Leistungen gerade erlaubt sind, vergibt das Spectrum Access System (SAS).",
      }),
    en: () =>
      tiers({
        title: "The three tiers of CBRS: who goes first",
        items: [
          ["1. Incumbents", "Naval radar and satellite ground stations", "Priority over everyone else"],
          ["2. Priority Access (PAL)", "County licence, ten years, 3,550 to 3,650 MHz", "Protected from GAA, yields to incumbents"],
          ["3. General Authorized Access (GAA)", "Most enterprise networks, 3,550 to 3,700 MHz", "No licence of your own, no interference protection"],
        ],
        note: "The Spectrum Access System (SAS) decides which channels and power levels are available at any moment.",
      }),
  },

  "anatel-weg": {
    "pt-br": () =>
      steps({
        title: "Do pedido à operação: o caminho na Anatel",
        items: [
          ["Outorga do SLP", "Pedido no sistema Mosaico, R$ 20 uma única vez"],
          ["Uso de radiofrequência", "Define faixa, largura de banda e prazo; preço pelo PPDUR"],
          ["Licença das estações", "Estações-base uma a uma, terminais móveis em bloco; TFI por estação"],
          ["Operação", "TFF anual de 33% da TFI"],
        ],
      }),
  },

  entscheidung: {
    de: () =>
      columns({
        title: "Private 5G, Wi-Fi 6E oder beides",
        items: [
          ["Eher Private 5G", ["Fahrzeuge und Roboter wechseln ständig die Funkzelle", "Garantierte Latency oder Vorrang nötig", "Große Hallen, Höfe, Hochregale", "Funkumgebung mit Nachbarn oder Altsystemen geteilt"]],
          ["Eher Wi-Fi 6E", ["Geräte stehen fest oder bewegen sich langsam", "Notebooks, Scanner, Drucker mit WLAN", "Überschaubare Fläche in der Halle", "Keine passenden Geräte mit 5G-Modul"]],
          ["Beides", ["5G für mobile und kritische Prozesse", "Wi-Fi für Büro und feste Arbeitsplätze"], "In der Praxis der häufigste Fall"],
        ],
      }),
    en: () =>
      columns({
        title: "Private 5G, Wi-Fi 6E or both",
        items: [
          ["Leans to private 5G", ["Vehicles and robots keep changing cells", "Guaranteed latency or priority needed", "Large halls, yards, high-bay racking", "Radio environment shared with neighbours or legacy systems"]],
          ["Leans to Wi-Fi 6E", ["Devices stay put or move slowly", "Laptops, scanners, printers with Wi-Fi", "A manageable indoor area", "No suitable devices with a 5G module"]],
          ["Both", ["5G for mobile and critical processes", "Wi-Fi for offices and fixed workstations"], "The most common outcome in practice"],
        ],
      }),
    "pt-br": () =>
      columns({
        title: "Private 5G, Wi-Fi 6E ou os dois",
        items: [
          ["Mais para Private 5G", ["Veículos e robôs trocam de célula o tempo todo", "Latency garantida ou prioridade necessária", "Galpões grandes, pátios, armazéns verticais", "Ambiente de rádio dividido com vizinhos ou sistemas legados"]],
          ["Mais para Wi-Fi 6E", ["Dispositivos parados ou em movimento lento", "Notebooks, coletores e impressoras com Wi-Fi", "Área interna administrável", "Faltam dispositivos adequados com módulo 5G"]],
          ["Os dois", ["5G para processos móveis e críticos", "Wi-Fi para escritório e postos fixos"], "Na prática, o caso mais comum"],
        ],
      }),
  },

  "cause-15": {
    de: () =>
      columns({
        title: "Gleiches Gerät, gleiches Gebäude, zwei Ergebnisse",
        items: [
          ["Im Labor", ["Das Modul versucht, sich über die Femtozelle des Labors anzumelden", "Die Femtozelle nimmt nur Testgeräte an", "Das Netz lehnt ab: Cause 15"], "Reject"],
          ["In einem Büro im selben Gebäude", ["Dasselbe Modul, dieselbe Konfiguration", "Normales Netz statt Femtozelle", "Keine Fehler, keine Verzögerung"], "Attach im ersten Anlauf"],
        ],
        note: "Cause 15 heißt: In diesem Bereich darf sich das Gerät nicht anmelden, es soll einen anderen suchen. Das ist eine Entscheidung des Netzes und kein Empfangsproblem.",
      }),
    en: () =>
      columns({
        title: "Same device, same building, two results",
        items: [
          ["In the lab", ["The module tries to attach through the lab's femtocell", "The femtocell accepts test devices only", "The network refuses: cause 15"], "Reject"],
          ["In an office in the same building", ["Same module, same configuration", "Normal network instead of the femtocell", "No errors, no delay"], "Attached on the first attempt"],
        ],
        note: "Cause 15 means: the device may not register in this area and should look for another one. That is a decision by the network and not a coverage problem.",
      }),
    "pt-br": () =>
      columns({
        title: "Mesmo dispositivo, mesmo prédio, dois resultados",
        items: [
          ["No laboratório", ["O módulo tenta se registrar pela femtocélula do laboratório", "A femtocélula aceita só dispositivos de teste", "A rede recusa: Cause 15"], "Reject"],
          ["Em um escritório no mesmo prédio", ["O mesmo módulo, a mesma configuração", "Rede normal em vez da femtocélula", "Sem erros, sem atraso"], "Attach na primeira tentativa"],
        ],
        note: "Cause 15 significa: o dispositivo não pode se registrar nesta área e deve procurar outra. É uma decisão da rede, não um problema de sinal.",
      }),
  },
};

/**
 * Fingerabdruck aller Grafiken. Astro hebt fertig umgewandelte Beiträge zwischen den Builds auf und
 * verwirft sie nur bei geänderter Einstellung; ohne diesen Wert erschiene eine geänderte Grafik nicht.
 */
export const FIGURES_VERSION = createHash("sha256")
  .update(JSON.stringify(Object.values(FIGURES).map((byLocale) => Object.entries(byLocale).map(([locale, render]) => render(locale)))))
  .digest("hex")
  .slice(0, 12);

/** HTML der Grafik oder undefined, wenn es sie in dieser Sprache nicht gibt. */
export function figureHtml(name, locale) {
  return FIGURES[name]?.[locale]?.(locale);
}
