import { getCollection, type CollectionEntry } from "astro:content";

const DEV = import.meta.env.DEV;

/** Drafts are visible in `pnpm dev` and never reach a production build. */
const published = <T extends { data: { draft: boolean } }>(items: T[]) =>
  DEV ? items : items.filter((i) => !i.data.draft);

export async function getPosts(): Promise<CollectionEntry<"blog">[]> {
  return published(await getCollection("blog")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

export async function getStudies(): Promise<CollectionEntry<"caseStudies">[]> {
  return published(await getCollection("caseStudies")).sort(
    (a, b) => b.data.order - a.data.order,
  );
}

export async function getBuilds(): Promise<CollectionEntry<"projects">[]> {
  return (await getCollection("projects")).sort((a, b) => b.data.order - a.data.order);
}
