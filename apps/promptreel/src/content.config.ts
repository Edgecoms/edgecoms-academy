import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const md = (dir: string) => glob({ pattern: '**/*.md', base: `./src/content/${dir}` });

const article = z.object({
  title: z.string(),
  /** <title> tag, when it differs from the headline. */
  seoTitle: z.string().optional(),
  description: z.string(),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  category: z.string(),
  cover: z.string(),
  coverAlt: z.string(),
  /** Shows the "Hero image is AI-generated" credit. */
  aiCover: z.boolean().default(false),
  tldr: z.string().optional(),
  related: z.array(reference('blog')).default([]),
  /** Shown at the end of the article and emitted as FAQPage structured data. */
  faqs: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
  /** Any extra schema.org objects (HowTo, SoftwareApplication, ...). */
  schema: z.array(z.looseObject({ '@type': z.string() })).default([]),
});

export const collections = {
  blog: defineCollection({ loader: md('blog'), schema: article }),
  guides: defineCollection({ loader: md('guides'), schema: article }),
};
