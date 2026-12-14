import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const insights = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/insights" }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(160),
    category: z.enum([
      "Programme",
      "Comparison",
      "Process",
      "Families",
      "Tax",
      "Living",
      "Investment",
      "Citizenship",
    ]),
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

const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    label: z.string(),
    description: z.string().max(160),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

export const collections = { insights, pages };
