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
      thumbnail: z.object({ path: z.string(), alt: z.string(), caption: z.string().optional() }).optional(),
      example: z.boolean().default(false),
      featured: z.boolean().default(false),
      topics: z.array(z.string()).default([]),
      attachments: z.array(z.object({ label: z.string(), path: z.string() })).default([]),
      relatedProjects: z.array(z.string()).default([]),
      relatedArticles: z.array(z.string()).default([]),
    }),
  }),
  articles: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
    schema: z.object({
      ...common,
      category: z.string(),
      tags: z.array(z.string()).default([]),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      example: z.boolean().default(false),
      relatedArticles: z.array(z.string()).default([]),
      relatedProjects: z.array(z.string()).default([]),
    }).refine(data => !data.updated || data.updated >= data.date, {
      path: ['updated'], message: 'Updated date must be on or after the publication date.',
    }),
  }),
  pages: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
    schema: z.object(common),
  }),
};
