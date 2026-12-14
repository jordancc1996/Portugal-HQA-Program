import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const insights = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/insights" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    readTime: z.string(),
    updated: z.coerce.date(),
    slug: z.string(),
    mentions: z
      .array(z.enum(["startingInvestment", "daysInPortugal", "yearsToCitizenship", "typicalTimeline"]))
      .optional(),
  }),
});

export const collections = { insights };
