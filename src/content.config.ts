import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: ({ image }) => z.object({
    cover: image().optional(),
    title: z.string().trim().min(1),
    seoTitle: z.string().trim().optional(),
    description: z.string().trim().min(1),
    tags: z.array(z.string().trim().min(1)).default([]),
    date: z.union([z.iso.date(), z.date()]).pipe(z.coerce.date()),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
