import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per project and language: src/content/projects/<de|en>/<slug>.md
// featured: true → large card on the home page + own project page
// featured: false → short entry under "Weitere Projekte"
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string(),
      year: z.string(),
      role: z.string().optional(),
      team: z.string().optional(),
      stack: z.array(z.string()).default([]),
      links: z.array(z.object({ label: z.string(), href: z.string().url().optional() })).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** 'browser' draws a simple browser frame around a screenshot; 'plain' shows the image as is */
      coverFrame: z.enum(['browser', 'plain']).default('browser'),
      /** Shown in place of a cover image on the project page while media is missing */
      mediaTodo: z.string().optional(),
      order: z.number(),
      featured: z.boolean().default(false),
    }),
});

export const collections = { projects };
