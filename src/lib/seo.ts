import { getDict, type Locale } from "../i18n/utils";
import { COMPANY } from "../config/company";

const SITE = "https://www.sajconnect.com";

const OG_LOCALE: Record<Locale, string> = {
  de: "de_DE",
  en: "en_US",
  "pt-br": "pt_BR",
};

export interface SeoMeta {
  title: string;
  description: string;
  locale: Locale;
  path: string;
  image?: string;
  type?: "website" | "article";
}

export function buildSeo(meta: SeoMeta) {
  const url = `${SITE}${meta.path}`;
  const ogImage = meta.image ?? `${SITE}/og-default.png`;

  return {
    canonical: url,
    ogLocale: OG_LOCALE[meta.locale],
    ogImage,
    ogType: meta.type ?? "website",
    title: meta.title,
    description: meta.description,
    siteName: "SAJ Connect",
  };
}

export interface SeoText {
  title?: string;
  description?: string;
}

/**
 * Title und Description aus dem SEO-Audit (Namensraum "seo" der Sprachdatei).
 * In pt-br bewusst nicht gepflegt: dort greifen die bisherigen Texte.
 */
export function seoText(locale: Locale, key: string): SeoText | undefined {
  return getDict<SeoText | undefined>(locale, `seo.${key}`);
}

/** Name des Service-Knotens einer Schwerpunktseite, falls für die Sprache gepflegt. */
export function serviceName(locale: Locale, key: string): string | undefined {
  return getDict<string | undefined>(locale, `seo.service.${key}.name`);
}

const ORG_ID = `${SITE}/#organization`;

/** Sprachkennung für schema.org (inLanguage). */
export const IN_LANGUAGE: Record<Locale, string> = {
  de: "de-DE",
  en: "en-US",
  "pt-br": "pt-BR",
};

/**
 * Organization + WebSite als ein Graph auf jeder Seite (Fix-Kit 01 aus dem
 * SEO-Audit vom 10.12.2026). Nur verifizierte Angaben: keine Registerdaten,
 * kein sameAs, kein Telefon, keine Personen.
 */
export function siteGraphJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "SAJ Connect",
        legalName: COMPANY.legalName,
        url: `${SITE}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE}/logo.svg`,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: COMPANY.address.street,
          postalCode: COMPANY.address.postalCode,
          addressLocality: COMPANY.address.city,
          addressCountry: COMPANY.address.countryCode,
        },
        areaServed: [
          { "@type": "Country", name: "Germany" },
          { "@type": "Country", name: "United States" },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          url: `${SITE}/en/contact/`,
          contactType: "customer support",
          availableLanguage: ["de", "en", "pt-BR"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        name: "SAJ Connect",
        url: `${SITE}/`,
        publisher: { "@id": ORG_ID },
        inLanguage: ["de-DE", "en-US", "pt-BR"],
      },
    ],
  };
}

/** Service-Knoten für eine Schwerpunktseite (Fix-Kit 02). */
export function serviceJsonLd(opts: { locale: Locale; path: string; name: string; description: string }) {
  const url = `${SITE}${opts.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: opts.name,
    description: opts.description,
    url,
    inLanguage: IN_LANGUAGE[opts.locale],
    provider: { "@id": ORG_ID },
    areaServed: [
      { "@type": "Country", name: "Germany" },
      { "@type": "Country", name: "United States" },
    ],
  };
}

/**
 * BlogPosting je Beitrag (Fix-Kit 03). Autor und Datumsangaben fehlen bewusst,
 * bis sie bestätigt sind.
 */
export function blogPostingJsonLd(opts: { locale: Locale; path: string; headline: string }) {
  const url = `${SITE}${opts.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: opts.headline,
    mainEntityOfPage: url,
    url,
    inLanguage: IN_LANGUAGE[opts.locale],
    image: `${SITE}/og-default.png`,
    publisher: { "@id": ORG_ID },
  };
}
