import { getDict, localizedPath, t, type Locale } from "../i18n/utils";
import { COMPANY } from "../config/company";
import { findPerson } from "../config/people";

export const SITE = "https://www.sajconnect.com";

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

/** Title (max. 60 Zeichen) und Description (max. 160 Zeichen) aus dem Namensraum "seo" der Sprachdatei. */
export function seoText(locale: Locale, key: string): SeoText | undefined {
  return getDict<SeoText | undefined>(locale, `seo.${key}`);
}

const ORG_ID = `${SITE}/#organization`;

/** Sprachkennung für schema.org (inLanguage). */
export const IN_LANGUAGE: Record<Locale, string> = {
  de: "de-DE",
  en: "en-US",
  "pt-br": "pt-BR",
};

const AREA_SERVED = [
  { "@type": "Country", name: "Germany" },
  { "@type": "Country", name: "United States" },
];

/**
 * Organization + WebSite als ein Graph auf jeder Seite. Nur geprüfte Angaben:
 * Registerdaten wie im Impressum, Profile mit derselben Website und Anschrift.
 */
export function siteGraphJsonLd(locale: Locale) {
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
          url: `${SITE}/logo.png`,
          width: 1128,
          height: 406,
        },
        description: t(locale)("seo.organization.description"),
        knowsAbout: ["Private 5G", "FRMCS", "V2X", "eSIM", "IoT", "Non-Terrestrial Networks", "NIS2", "KRITIS"],
        identifier: {
          "@type": "PropertyValue",
          propertyID: "Handelsregister",
          value: `${COMPANY.register.number}, ${COMPANY.register.court.de}`,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: COMPANY.address.street,
          postalCode: COMPANY.address.postalCode,
          addressLocality: COMPANY.address.city,
          addressCountry: COMPANY.address.countryCode,
        },
        areaServed: AREA_SERVED,
        contactPoint: {
          "@type": "ContactPoint",
          url: `${SITE}${localizedPath(locale, "/contact")}`,
          contactType: "sales",
          availableLanguage: ["de", "en", "pt-BR"],
        },
        sameAs: COMPANY.profiles,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        name: "SAJ Connect",
        url: `${SITE}/`,
        publisher: { "@id": ORG_ID },
        inLanguage: Object.values(IN_LANGUAGE),
      },
    ],
  };
}

/** Service-Knoten einer Leistungsseite; der Name kommt aus "seo.service" der Sprachdatei. */
export function serviceJsonLd(opts: { locale: Locale; path: string; key: string; description: string }) {
  const url = `${SITE}${opts.path}`;
  const name = getDict<string | undefined>(opts.locale, `seo.service.${opts.key}`);
  if (!name) throw new Error(`seo.service.${opts.key} fehlt in ${opts.locale}`);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    description: opts.description,
    url,
    inLanguage: IN_LANGUAGE[opts.locale],
    provider: { "@id": ORG_ID },
    areaServed: AREA_SERVED,
  };
}

const isoDate = (date: Date) => date.toISOString().slice(0, 10);

/** Person mit Zugehörigkeit zur Firma; das LinkedIn-Profil kommt aus config/people.ts, falls vorhanden. */
function personNode(name: string, jobTitle?: string) {
  const person = findPerson(name);
  return {
    "@type": "Person",
    name,
    ...(jobTitle && { jobTitle }),
    ...(person && { url: person.linkedin, sameAs: [person.linkedin] }),
    worksFor: { "@id": ORG_ID },
  };
}

export function personJsonLd(name: string, jobTitle?: string) {
  return { "@context": "https://schema.org", ...personNode(name, jobTitle) };
}

/** BlogPosting je Beitrag. Autor und Datumsangaben stehen genauso sichtbar auf der Seite. */
export function blogPostingJsonLd(opts: {
  locale: Locale;
  path: string;
  headline: string;
  description: string;
  author: string;
  publishedAt: Date;
  modifiedAt: Date;
  sources: { label: string; url: string }[];
}) {
  const url = `${SITE}${opts.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: opts.headline,
    description: opts.description,
    mainEntityOfPage: url,
    url,
    inLanguage: IN_LANGUAGE[opts.locale],
    image: `${SITE}/og-default.png`,
    datePublished: isoDate(opts.publishedAt),
    dateModified: isoDate(opts.modifiedAt),
    author: personNode(opts.author),
    publisher: { "@id": ORG_ID },
    ...(opts.sources.length > 0 && {
      citation: opts.sources.map((s) => ({ "@type": "CreativeWork", name: s.label, url: s.url })),
    }),
  };
}

/** BreadcrumbList zu den sichtbaren Brotkrumen; der letzte Eintrag ist die Seite selbst. */
export function breadcrumbJsonLd(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `${SITE}${item.href}`,
    })),
  };
}
