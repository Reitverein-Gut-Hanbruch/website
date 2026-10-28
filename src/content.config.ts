import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const news = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/news" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      topic: z.string(),
      teaser: z.string(),
      /** Picture shown on the Stalltafel and at the top of the post */
      cover: image().optional(),
      /** Flyer or full image shown beside the post text */
      image: z.string().optional(),
      imageAlt: z.string().optional(),
    }),
});

export const collections = { news };
