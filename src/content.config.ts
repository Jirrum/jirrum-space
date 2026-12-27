import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const lessons = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    order: z.number().int().positive(),
    summary: z.string(),
    audience: z.string(),
    minutes: z.number().int().positive(),
    needs: z.array(z.string()).default([]),
    searchHint: z.string().optional(),
    keywords: z.string().optional(),
  }),
});

const courses = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/courses' }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      type: z.string(),
      summary: z.string(),
      image: image(),
      order: z.number().int().positive(),
      year: z.number().int().optional(),
      tools: z.array(z.string()).default([]),
      links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    }),
});

export const collections = { lessons, courses, projects };
