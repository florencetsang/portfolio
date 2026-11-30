import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Projects: one folder per project in src/content/projects/<slug>/
 *   en.md          full details (required)
 *   zh-hant.md     Chinese text; any field you leave out is copied from en.md
 *   screenshot.png image shown on the card (run `npm run screenshots` to refresh)
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      tags: z.array(z.string()).optional(),
      stack: z.array(z.string()).optional(),
      liveUrl: z.url().optional(),
      repoUrl: z.url().optional(),
      screenshot: image().optional(),
      screenshotAlt: z.string().optional(),
      featured: z.boolean().optional(),
      /** Lower numbers appear first. */
      order: z.number().optional(),
      year: z.string().optional(),
      role: z.string().optional(),
      status: z.string().optional(),
    }),
});

/** Blog posts: src/content/blog/<en|zh-hant>/<slug>.md */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };
