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
      /** Illustration on the home page card when there is no cover image */
      visual: z.enum(['voice', 'board']).optional(),
      /** One or two characters shown on the small card when there is no cover image */
      monogram: z.string().max(2).optional(),
      /** Shown in place of a cover image on the project page while media is missing */
      mediaTodo: z.string().optional(),
      /** Short label for the kind of work, shown on the home page card, e.g. "Produkt + Entwicklung" */
      focus: z.string().optional(),
      /** Three-line summary at the top of the project page */
      summary: z.object({ problem: z.string(), role: z.string().optional(), result: z.string() }).optional(),
      /** Screenshots with a short explanation, shown under the cover: "how it works" without clicking through */
      steps: z.array(z.object({ title: z.string(), text: z.string(), image: image(), alt: z.string() })).default([]),
      /** Before and after: the same page in the old and the new version, on desktop and phone */
      compare: z
        .array(
          z.object({
            title: z.string(),
            /** Small text next to the title, e.g. the old name of the page */
            aside: z.string().optional(),
            text: z.string().optional(),
            before: z.object({ desktop: image(), mobile: image() }),
            after: z.object({ desktop: image(), mobile: image() }),
          })
        )
        .default([]),
      /** A thesis or paper behind the project, shown as its own block at the end of the page */
      thesis: z
        .object({
          kind: z.string(),
          title: z.string(),
          meta: z.string(),
          question: z.string(),
          method: z.array(z.string()).default([]),
          /** Findings, each with either a dot grid (one dot per participant) or a few bars (values in percent) */
          findings: z
            .array(
              z.object({
                title: z.string(),
                text: z.string(),
                dots: z.object({ total: z.number().int(), value: z.number().int(), caption: z.string() }).optional(),
                bars: z.array(z.object({ label: z.string(), value: z.number(), display: z.string() })).optional(),
              })
            )
            .default([]),
          /** One line shown next to the findings heading, e.g. the source */
          findingsNote: z.string().optional(),
          href: z.string().url().optional(),
        })
        .optional(),
      order: z.number(),
      featured: z.boolean().default(false),
    }),
});

export const collections = { projects };
