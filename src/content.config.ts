import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const common = { title: z.string(), summary: z.string(), draft: z.boolean().default(false) };
export const collections = {
  projects: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
    schema: z.object({
      ...common,
      category: z.enum(['Engineering Projects', 'Research Projects', 'Computational Simulation', 'Independent Projects']),
      image: z.string().optional(),
      imageAlt: z.string().optional(),
      example: z.boolean().default(false),
    }),
  }),
  articles: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
    schema: z.object({
      ...common,
      category: z.string(),
      tags: z.array(z.string()).default([]),
      date: z.coerce.date(),
      example: z.boolean().default(false),
    }),
  }),
  pages: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
    schema: z.object(common),
  }),
};
