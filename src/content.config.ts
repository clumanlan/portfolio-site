import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/index.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    // Obsidian writes unquoted dates (YAML parses them as Date); normalize to "YYYY-MM-DD".
    date: z.union([z.string(), z.date()]).transform((d) =>
      typeof d === 'string' ? d : d.toISOString().slice(0, 10)
    ),
    description: z.string(),
    stage: z.enum(['idea', 'working', 'settled']).default('working'),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    stack: z.array(z.string()),
    github: z.string().url(),
    demo: z.string().url().optional(),
    image: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { blog, projects };
