import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Drafts (gitignored) load only with PREVIEW_DRAFTS=1 (npm run drafts). CI never sets it.
const dev = process.env.PREVIEW_DRAFTS === '1';

const work = defineCollection({
  loader: glob({
    pattern: dev ? ['case-studies/*.md', 'drafts/*.md'] : 'case-studies/*.md',
    base: './src/content',
    // The file name is the URL slug, whichever folder it comes from.
    generateId: ({ entry }) => entry.split('/').pop()!.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    period: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    org: z.string().default('Appvantage'),
    impact: z.number().default(0),
    visual: z.any().optional(),
    art: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { work };
