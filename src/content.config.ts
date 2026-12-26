import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.number(),
      order: z.number(),
      // lead = the big band, featured = image or text feature, archive = the compact list
      tier: z.enum(['lead', 'featured', 'archive']),
      tech: z.array(z.string()).default([]),
      repo: z.url().optional(),
      live: z.url().optional(),
      image: image().optional(),
      alt: z.string().optional(),
    }),
});

export const collections = { projects };
