import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { NAME, DESCRIPTION, BASE_URL } from "@/lib/site";
import { getPosts, getStudies } from "@/lib/content";

export async function GET(context: APIContext) {
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  const studies = (await getStudies()).filter((s) => !s.data.draft);

  const items = [
    ...posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: `/blog/${p.id}/`,
      categories: p.data.topic ? [p.data.topic, ...p.data.tags] : p.data.tags,
    })),
    ...studies.map((s) => ({
      title: s.data.title,
      description: s.data.description,
      pubDate: s.data.pubDate,
      link: `/work/${s.id}/`,
      categories: ["Case study", ...s.data.tags],
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: `${NAME}: writing`,
    description: DESCRIPTION,
    site: context.site ?? BASE_URL,
    items,
    customData: "<language>en</language>",
  });
}
