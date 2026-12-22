/** Frei erfundene Beispieldaten im Antwortformat von OpenRegister, für `--demo`. */

const EUR = 100;
const rolle = (code, label_de) => ({ code, label_de, label_de_short: label_de });
const GF = rolle("DIRECTOR", "Geschäftsführer/in");
const PROKURA = rolle("PROKURA", "Prokura");

const firmen = [
  ["DE-HRB-X0000-100001", "Musterfunk Technik GmbH", "gmbh", "Musterstadt", "100001", true],
  ["DE-HRB-X0000-100002", "Musterfunk Holding GmbH", "gmbh", "Musterstadt", "100002", true],
  ["DE-HRB-X0000-100003", "Musterfunk Service UG (haftungsbeschränkt)", "ug", "Beispielhausen", "100003", true],
  ["DE-HRB-X0000-100004", "Beispiel Antennenbau GmbH", "gmbh", "Beispielhausen", "100004", false],
].map(([company_id, name, legal_form, city, register_number, active]) => ({
  company_id, name, legal_form, register_number, active, country: "DE",
  register_court: "Musterstadt", register_type: "HRB",
  purpose: "Entwicklung und Vertrieb von Funktechnik.",
  address: { city, country: "Germany", formatted_value: `Beispielweg 1, 00000 ${city}` },
}));

const jahre = [
  [2024, 9_400_000, 610_000, 5_200_000, 2_450_000, 58],
  [2023, 8_100_000, 420_000, 4_700_000, 1_840_000, 51],
  [2022, 6_900_000, -180_000, 4_300_000, 1_420_000, 47],
  [2021, 6_200_000, 230_000, 3_900_000, 1_600_000, 42],
  [2020, null, 150_000, 3_500_000, 1_370_000, 39],
].map(([jahr, umsatz, gewinn, bilanz, kapital, employees]) => ({
  date: `${jahr}-12-31`, report_id: `demo-${jahr}`, short_year: false, employees,
  revenue: umsatz && umsatz * EUR, net_income: gewinn * EUR,
  balance_sheet_total: bilanz * EUR, equity: kapital * EUR,
  cash: bilanz * 0.2 * EUR, liabilities: (bilanz - kapital) * EUR,
}));

const person = (id, name) => ({ id, name, type: "natural_person" });
const ERIKA = person("demo-person-1", "Erika Mustermann");
const MAX = person("demo-person-2", "Max Mustermann");
const schaetzung = (value, min, max) => ({ value, min, max, confidence: "medium", date: "2024-12-31" });

function firma(f) {
  return {
    id: f.company_id, status: f.active ? "active" : "inactive", legal_form: f.legal_form,
    name: { name: f.name, legal_form: f.legal_form, start_date: "2016-04-01" },
    names: [
      { name: "Mustermann Funk GmbH", legal_form: "gmbh", start_date: "2009-03-12" },
      { name: f.name, legal_form: f.legal_form, start_date: "2016-04-01" },
    ],
    address: { ...f.address, start_date: "2016-04-01" }, addresses: [],
    register: { register_court: f.register_court, register_type: "HRB", register_number: f.register_number },
    registers: [], incorporated_at: "2009-03-12", terminated_at: f.active ? null : "2021-06-30",
    capital: { amount: 100000, currency: "EUR", start_date: "2016-04-01" },
    capitals: [
      { amount: 25000, currency: "EUR", start_date: "2009-03-12" },
      { amount: 100000, currency: "EUR", start_date: "2016-04-01" },
    ],
    purpose: { purpose: f.purpose, start_date: "2009-03-12" }, purposes: [],
    contact: { website_url: "https://example.com", email: "info@example.com", phone: "+49 000 000000", vat_id: "DE000000000", social_media: {} },
    industry_codes: { WZ2025: [{ code: "26.30", label_de: "Herstellung von Geräten der Telekommunikationstechnik", primary: true, subclasses: [] }] },
    indicators: jahre,
    estimates: { revenue: null, employees: null, ebitda: schaetzung(1_100_000 * EUR, 700_000 * EUR, 1_600_000 * EUR) },
    representation: [
      { ...ERIKA, role: "DIRECTOR", role_detail: GF, start_date: "2009-03-12", end_date: null },
      { ...MAX, role: "PROKURA", role_detail: PROKURA, start_date: "2018-02-01", end_date: null },
      { id: null, name: "Otto Beispiel", type: "natural_person", role: "DIRECTOR", role_detail: GF, start_date: "2009-03-12", end_date: "2015-12-31" },
    ],
    representation_rule: "Ist nur eine Person bestellt, vertritt sie die Gesellschaft allein.",
    documents: [{ id: "demo-dokument-1", date: "2016-04-01", latest: true, type: "shareholder_list" }],
    acquisitions: [], asset_spin_offs: [], merged_into: null, profit_transfer_agreement: null,
    insolvencies: [], sources: [],
  };
}

const beteiligung = (f, percentage_share, end = null) => ({
  company_id: f.company_id, name: f.name, percentage_share, nominal_share: percentage_share * 1000,
  relation_type: "shareholder", start: "2016-04-01", end,
});

export async function demoAbruf(adresse, optionen) {
  const { pathname, searchParams } = new URL(adresse);
  const antwort = (daten, status = 200) => new Response(JSON.stringify(daten), { status });
  const [, , art, id, teil] = pathname.split("/");
  if (art === "credits") return antwort({ included_credits: 500, remaining_credits: 500, used_credits: 0, overage_credits: 0, paid: false });
  if (art === "autocomplete") {
    const q = searchParams.get("query").toLowerCase();
    return antwort({ results: firmen.filter((f) => f.name.toLowerCase().includes(q)) });
  }
  if (art === "search") {
    const { query, filters } = JSON.parse(optionen.body);
    const ort = filters.find((f) => f.field === "city")?.value.toLowerCase();
    const results = firmen.filter((f) =>
      (!query || f.name.toLowerCase().includes(query.value.toLowerCase())) &&
      (!ort || f.address.city.toLowerCase() === ort) &&
      (f.active || !filters.some((x) => x.field === "active")));
    return antwort({ results, pagination: { page: 1, per_page: 20, total_pages: 1, total_results: results.length } });
  }
  if (art === "person") {
    const p = [ERIKA, MAX].find((x) => x.id === id);
    if (!p) return antwort({}, 404);
    if (teil) return antwort({ person_id: id, holdings: [beteiligung(firmen[1], 60)] });
    const [first_name, last_name] = p.name.split(" ");
    return antwort({
      id, first_name, last_name, city: "Musterstadt", date_of_birth: "1970-01-01", age: 56,
      management_positions: [
        { company_name: firmen[0].name, register_id: firmen[0].company_id, role: "DIRECTOR", role_detail: GF, start_date: "2009-03-12" },
        { company_name: firmen[3].name, register_id: firmen[3].company_id, role: "DIRECTOR", role_detail: GF, start_date: "2012-01-01", end_date: "2021-06-30" },
      ],
    });
  }
  if (art === "document") return antwort({ id, url: "https://example.com", type: "shareholder_list" });
  const f = firmen.find((x) => x.company_id === id);
  if (art !== "company" || !f) return antwort({}, 404);
  if (!teil) return antwort(firma(f));
  if (teil === "financials") return antwort({ indicators: jahre, estimates: {}, merged: null, reports: [] });
  if (teil === "holdings") return antwort({ company_id: id, holdings: [beteiligung(firmen[2], 100), beteiligung(firmen[3], 51, "2021-06-30")] });
  const natuerlich = (p, anteil) => ({ ...p, percentage_share: anteil, nominal_share: anteil * 1000, role_detail: rolle("SHAREHOLDER", "Gesellschafter/in"), start: "2016-04-01", natural_person: { city: "Musterstadt" }, legal_person: null });
  if (teil === "owners") {
    const holding = { ...natuerlich(MAX, 75), id: firmen[1].company_id, name: firmen[1].name, type: "legal_person", natural_person: null, legal_person: { name: firmen[1].name, city: "Musterstadt", country: "DE" } };
    return antwort({ company_id: id, best_available: false, sources: [], owners: id === firmen[1].company_id ? [natuerlich(ERIKA, 60), natuerlich(MAX, 40)] : [holding, natuerlich(MAX, 25)] });
  }
  if (teil === "ubo") return antwort({ company_id: id, ubos: [{ ...ERIKA, percentage_share: 45, max_percentage_share: 45 }, { ...MAX, percentage_share: 55, max_percentage_share: 55 }] });
  return antwort({}, 404);
}
