import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Drafts (gitignored) load only with PREVIEW_DRAFTS=1 (npm run drafts). CI never sets it.
const dev = process.env.PREVIEW_DRAFTS === '1';

// The file name is the URL slug, whichever folder it comes from.
const generateId = ({ entry }: { entry: string }) => entry.split('/').pop()!.replace(/\.md$/, '');

const work = defineCollection({
  loader: glob({ pattern: dev ? ['case-studies/*.md', 'drafts/*.md'] : 'case-studies/*.md', base: './src/content', generateId }),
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

// Short articles about how I think. `from` names the case studies where the lesson was learnt.
const notes = defineCollection({
  loader: glob({ pattern: dev ? ['notes/*.md', 'drafts/notes/*.md'] : 'notes/*.md', base: './src/content', generateId }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    summary: z.string(),
    topic: z.string(),
    rank: z.number().default(0),
    from: z.array(z.string()).default([]),
    art: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { work, notes };
