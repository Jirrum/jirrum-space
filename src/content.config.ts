import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const lessons = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    order: z.number().int().positive(),
    summary: z.string(),
    serves: z.string(),
    minutes: z.number().int().positive(),
    ingredients: z.array(z.string()).default([]),
    searchHint: z.string().optional(),
    keywords: z.string().optional(),
  }),
});

const courses = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/courses' }),
});

export const collections = { lessons, courses };
