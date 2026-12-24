import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const localized = z.object({
  fr: z.string(),
  en: z.string(),
});

// Each spec line is one line of the project sheet:
// "" is a blank line, "- " starts a bullet, and **text** is bold.
const localeCopy = z.object({
  spec: z.array(z.string()),
  body: z.array(z.string()),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      order: z.number().int().positive(),
      slug: z.string(),
      wixPath: z.string(),
      cardTitle: localized,
      cardSubtitle: localized,
      title: localized,
      thumb: image(),
      hero: image(),
      heroAlt: localized,
      fr: localeCopy,
      en: localeCopy,
      gallery: z.array(
        z.object({
          image: image(),
          title: localized,
          caption: localized,
        }),
      ),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: ({ image }) =>
    z.object({
      portrait: image().optional(),
      fr: z
        .object({
          paragraphs: z.array(z.string()).optional(),
          lines: z.array(z.string()).optional(),
        })
        .optional(),
      en: z
        .object({
          paragraphs: z.array(z.string()).optional(),
          lines: z.array(z.string()).optional(),
        })
        .optional(),
    }),
});

export const collections = { projects, pages };
