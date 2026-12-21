import { getCollection, type CollectionEntry } from "astro:content";
import { contentSlug, LOCALES, type Locale } from "../i18n/utils";

export type Post = CollectionEntry<"blog">;

/** Veröffentlichte Beiträge einer Sprache, neueste zuerst. */
export async function publishedPosts(locale: Locale): Promise<Post[]> {
  const posts = await getCollection("blog", ({ data }) => !data.draft && data.locale === locale);
  return posts.sort((a, b) => +b.data.publishedAt - +a.data.publishedAt);
}

/** Sprachen, in denen es den Beitrag mit diesem Slug veröffentlicht gibt. */
export async function postLocales(slug: string): Promise<Locale[]> {
  const versions = await getCollection("blog", ({ id, data }) => !data.draft && contentSlug(id) === slug);
  return LOCALES.filter((locale) => versions.some((post) => post.data.locale === locale));
}

/** "Bezeichnung | https://…" aus den Kopfdaten in Bezeichnung und Adresse zerlegen. */
export function parseSource(source: string): { label: string; url: string } {
  const [, label, url] = source.match(/^(.+) \| (\S+)$/)!;
  return { label, url };
}
