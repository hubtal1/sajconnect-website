/**
 * Firmendaten an EINER Stelle. Impressum, Datenschutz, Kontakt, Über uns,
 * Footer und strukturierte Daten (SEO) lesen nur von hier.
 */
import type { Locale } from "../i18n/utils";

export const COMPANY = {
  /** Betreiberin der Website */
  legalName: "SAJ Connect GmbH",
  address: {
    street: "Egensbach 310",
    postalCode: "91238",
    city: "Offenhausen",
    countryCode: "DE",
    country: { de: "Deutschland", en: "Germany", "pt-br": "Alemanha" } as Record<Locale, string>,
  },
  /** Allgemeine Kontaktadresse (Impressum, Kontaktseite) */
  email: { user: "info", domain: "sajconnect.com" },
  /** Kontakt für Datenschutzanfragen */
  privacyEmail: { user: "datenschutz", domain: "sajconnect.com" },
  /** Bewusst leer: Telefonnummer wird derzeit nicht veröffentlicht. */
  phone: null as string | null,
  web: { url: "https://www.sajconnect.com", label: "www.sajconnect.com" },
  register: {
    court: {
      de: "Amtsgericht Nürnberg",
      en: "Local Court (Amtsgericht) of Nuremberg",
      "pt-br": "Amtsgericht Nürnberg (Tribunal de Primeira Instância de Nuremberg)",
    } as Record<Locale, string>,
    number: "HRB 45795",
  },
  /** Wirtschafts-Identifikationsnummer nach § 139c AO */
  economicId: "DE461462155",
  managingDirector: "Julian von Wild",
  /** Profile der Firma auf anderen Seiten (schema.org sameAs): nur geprüfte, mit gleicher Anschrift und Website */
  profiles: ["https://www.linkedin.com/company/sajconnect", "https://www.northdata.de/SAJ+Connect+GmbH"],
  usEntity: {
    legalName: "SAJ Connect US, Inc.",
    street: "100 N Howard St STE R",
    city: "Spokane",
    state: "WA",
    postalCode: "99201",
  },
} as const;
