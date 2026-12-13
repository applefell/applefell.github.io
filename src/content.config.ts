import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    year: z.number().int(),
    tags: z.array(z.string()).default([]),
    repoUrl: z.url().optional(),
    // A full URL, or a path on this site such as /Projects/assignments/movie.html
    liveUrl: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

const photos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/photos' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      image: image(),
      alt: z.string(),
      medium: z.enum(['film', 'digital']),
      date: z.coerce.date().optional(),
      camera: z.string().optional(),
      filmStock: z.string().optional(),
      caption: z.string().optional(),
    }),
});

const music = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/music' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    year: z.number().int(),
    kind: z.enum(['track', 'ep', 'album', 'mix', 'cover', 'wip']).default('track'),
    tags: z.array(z.string()).default([]),
    audioUrl: z.string().optional(),
    embedUrl: z.string().optional(),
    listenUrl: z.string().optional(),
  }),
});

export const collections = { blog, projects, photos, music };
