import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
  const posts = await getCollection("journal", ({ data }) => !data.draft);

  return rss({
    title: "TOPSAKAL PRODUCTION — Journal",
    description: "Notes on engineering, design, and production from the studio.",
    site: context.site ?? "https://topsakalproduction.com",
    items: posts
      .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
      .map((post) => ({
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.date,
        link: `/journal/${post.id}/`,
      })),
  });
}
