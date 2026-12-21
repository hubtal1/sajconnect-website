import { defineCollection, z } from "astro:content";

const jobs = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    locale: z.enum(["de", "en", "pt-br"]),
    location: z.string(),
    employmentType: z.enum(["full-time", "part-time", "contract", "internship"]),
    department: z.string().optional(),
    summary: z.string(),
    publishedAt: z.coerce.date(),
    closesAt: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    locale: z.enum(["de", "en", "pt-br"]),
    description: z.string(),
    /** Optionaler <title> ohne Markenzusatz (max. 60 Zeichen); sonst gilt title */
    seoTitle: z.string().optional(),
    /** Optionale Meta-Description (max. 160 Zeichen); sonst gilt description */
    seoDescription: z.string().optional(),
    author: z.string(),
    publishedAt: z.coerce.date(),
    /** Letzte fachliche Prüfung; erscheint als "Zuletzt geprüft" und als Änderungsdatum für Suchmaschinen */
    reviewedAt: z.coerce.date().optional(),
    /** Quellen unter dem Beitrag, je Eintrag "Bezeichnung | https://…" (flach, damit die Verwaltung sie erhält) */
    sources: z
      .array(z.string().regex(/^.+ \| https:\/\/\S+$/, 'Quelle bitte als "Bezeichnung | https://…" angeben'))
      .default([]),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    /** Eigene Abschlusszeile über dem Projektcheck-Button */
    cta: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { jobs, blog };
