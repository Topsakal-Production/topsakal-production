import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const journal = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/journal" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum([
      "Engineering",
      "Design",
      "Production",
      "Research",
      "Studio",
    ]),
    draft: z.boolean().default(false),
    cover: z.string().optional(),
  }),
});

export const collections = { journal };
